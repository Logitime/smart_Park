
'use client';

import { useState, useTransition, useEffect } from 'react';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ArrowRightLeft,
  CheckCircle2,
  Circle,
  Loader2,
  ShieldAlert,
  XCircle,
  Car,
  Clock,
} from 'lucide-react';
import { gates as initialGates, type Gate } from '@/lib/mock-data';
import { controlGate, readGateSensor, recognizeLPR } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type LPRResult = {
    gateId: string;
    identifier: string;
    entryTime: string;
    entryImageUrl: string;
}

export function AutoGateControl() {
  const [gates, setGates] = useState<Gate[]>(initialGates);
  const [lprResults, setLprResults] = useState<LPRResult[]>([]);
  const [isGatePending, startGateTransition] = useTransition();
  const [isSensorPending, startSensorTransition] = useTransition();
  const { toast } = useToast();

  useEffect(() => {
    const interval = setInterval(() => {
      handleSensorCheck();
    }, 5000); // Check sensors every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const handleGateControl = (gateId: string, command: 'open' | 'close') => {
    startGateTransition(async () => {
      const result = await controlGate(gateId, command);
      if (result.success) {
        toast({ title: 'نجاح', description: result.message });
        setGates(prev =>
          prev.map(g =>
            g.id === gateId ? { ...g, gateStatus: command } : g
          )
        );
        // If gate is opened, clear the LPR result for that gate
        if (command === 'open') {
            setLprResults(prev => prev.filter(r => r.gateId !== gateId));
        }
      } else {
        toast({
          variant: 'destructive',
          title: 'خطأ',
          description: result.error,
        });
      }
    });
  };

  const handleSensorCheck = () => {
    startSensorTransition(async () => {
        initialGates.forEach(async (gate) => {
            if (gate.status === 'offline') return;
            
            const result = await readGateSensor(gate.id);
            if (result.success) {
                const currentGateState = gates.find(g => g.id === gate.id);
                
                // Update gate sensor status in UI
                setGates(prev => prev.map(g => g.id === gate.id ? { ...g, sensorStatus: result.status as Gate['sensorStatus'] } : g));

                // If sensor is blocked and wasn't blocked before, trigger LPR
                if (result.status === 'blocked' && (!currentGateState || currentGateState.sensorStatus !== 'blocked')) {
                    handleLprRecognition(gate.id);
                }
            }
        });
    });
  };

  const handleLprRecognition = async (gateId: string) => {
    // Prevent multiple recognitions for the same gate
    if (lprResults.some(r => r.gateId === gateId)) return;
    
    // Using a mock image data URI as we don't have a live camera feed here.
    const mockImageDataUri = 'data:image/jpeg;base64,/9j/4...';
    const lprResult = await recognizeLPR(mockImageDataUri);

    if (lprResult.success && lprResult.data) {
        toast({ title: `مركبة مكتشفة عند ${gateId}`, description: `لوحة الترخيص: ${lprResult.data.identifier}` });
        setLprResults(prev => [...prev, { gateId, ...lprResult.data! }]);
    } else {
        toast({ variant: 'destructive', title: `خطأ في التعرف عند ${gateId}`, description: lprResult.error });
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {gates.map(gate => {
        const lprInfo = lprResults.find(r => r.gateId === gate.id);
        return (
          <Card key={gate.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <ArrowRightLeft className="h-6 w-6 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{gate.name}</p>
                    <Badge
                      variant={gate.status === 'online' ? 'default' : 'destructive'}
                      className={cn(
                        gate.status === 'online' && 'bg-green-500 hover:bg-green-600'
                      )}
                    >
                      {gate.status === 'online' ? 'متصل' : 'غير متصل'}
                    </Badge>
                  </div>
                </div>
                 <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    {gate.sensorStatus === 'clear' ? <Circle className="h-4 w-4 text-green-500" /> : <ShieldAlert className="h-4 w-4 text-yellow-500" />}
                    <span>المستشعر: {gate.sensorStatus === 'clear' ? 'خالٍ' : 'عائق'}</span>
                     {isSensorPending && <Loader2 className="h-4 w-4 animate-spin" />}
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
                {lprInfo ? (
                    <div className="p-4 border rounded-lg bg-muted/50 space-y-4">
                        <h4 className="font-semibold text-center">مركبة مكتشفة</h4>
                        <Image src={lprInfo.entryImageUrl} alt={`LPR for ${lprInfo.identifier}`} width={600} height={400} className="rounded-md border aspect-video object-cover" data-ai-hint="car license plate" />
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="flex items-center gap-2">
                                <Car className="h-5 w-5 text-muted-foreground" />
                                <div>
                                    <p className="text-muted-foreground">لوحة الترخيص</p>
                                    <p className="font-medium">{lprInfo.identifier}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="h-5 w-5 text-muted-foreground" />
                                <div>
                                    <p className="text-muted-foreground">وقت الدخول</p>
                                    <p className="font-medium">{lprInfo.entryTime}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground text-center p-8 border border-dashed rounded-lg">
                        <p>في انتظار اكتشاف مركبة...</p>
                    </div>
                )}
            </CardContent>
            <CardFooter className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/30 p-4 border-t">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    {gate.gateStatus === 'open' ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <XCircle className="h-4 w-4 text-red-500" />}
                    <span>حالة البوابة: {gate.gateStatus === 'open' ? 'مفتوحة' : 'مغلقة'}</span>
                </div>
                <div className="flex items-center gap-2">
                    {isGatePending ? (
                    <Button size="sm" disabled className="w-24">
                        <Loader2 className="h-4 w-4 animate-spin me-2" />
                        جاري...
                    </Button>
                    ) : (
                    <>
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleGateControl(gate.id, 'open')}
                        disabled={gate.status === 'offline' || gate.gateStatus === 'open'}
                        className="w-24"
                    >
                        فتح
                    </Button>
                    <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleGateControl(gate.id, 'close')}
                        disabled={gate.status === 'offline' || gate.gateStatus === 'closed'}
                        className="w-24"
                    >
                        إغلاق
                    </Button>
                    </>
                    )}
                </div>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}

    