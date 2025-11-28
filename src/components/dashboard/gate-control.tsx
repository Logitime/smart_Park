
'use client';

import { useState, useTransition } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  ArrowRightLeft,
  CheckCircle2,
  Circle,
  Loader2,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { gates as initialGates, type Gate } from '@/lib/mock-data';
import { controlGate, readGateSensor } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export function GateControl() {
  const [gates, setGates] = useState<Gate[]>(initialGates);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleGateControl = (gateId: string, command: 'open' | 'close') => {
    startTransition(async () => {
      const result = await controlGate(gateId, command);
      if (result.success) {
        toast({ title: 'نجاح', description: result.message });
        setGates(prev =>
          prev.map(g =>
            g.id === gateId ? { ...g, gateStatus: command } : g
          )
        );
      } else {
        toast({
          variant: 'destructive',
          title: 'خطأ',
          description: result.error,
        });
      }
    });
  };
  
  const handleSensorRead = (gateId: string) => {
    startTransition(async () => {
      const result = await readGateSensor(gateId);
       if (result.success) {
        setGates(prev =>
          prev.map(g =>
            g.id === gateId ? { ...g, sensorStatus: result.status as Gate['sensorStatus'] } : g
          )
        );
      } else {
        toast({
          variant: 'destructive',
          title: 'خطأ',
          description: result.error,
        });
      }
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>التحكم في البوابات</CardTitle>
        <CardDescription>
          فتح وإغلاق البوابات ومراقبة حالة المستشعرات.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        {gates.map((gate, index) => (
          <div key={gate.id}>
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
              <div className="flex items-center gap-2">
                {isPending ? (
                   <Button size="sm" disabled>
                    <Loader2 className="h-4 w-4 animate-spin me-2" />
                    جاري...
                  </Button>
                ) : (
                  <>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleGateControl(gate.id, 'open')}
                    disabled={gate.status === 'offline'}
                  >
                    فتح
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleGateControl(gate.id, 'close')}
                    disabled={gate.status === 'offline'}
                  >
                    إغلاق
                  </Button>
                  </>
                )}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    {gate.gateStatus === 'open' ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <XCircle className="h-4 w-4 text-red-500" />}
                    <span>حالة البوابة: {gate.gateStatus === 'open' ? 'مفتوحة' : 'مغلقة'}</span>
                </div>
                 <button onClick={() => handleSensorRead(gate.id)} className="flex items-center gap-2 hover:text-foreground transition-colors" disabled={isPending}>
                    {gate.sensorStatus === 'clear' ? <Circle className="h-4 w-4 text-green-500" /> : <ShieldAlert className="h-4 w-4 text-yellow-500" />}
                    <span>المستشعر: {gate.sensorStatus === 'clear' ? 'خالٍ' : 'عائق'}</span>
                </button>
            </div>
            {index < gates.length - 1 && <Separator className="mt-6" />}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

    