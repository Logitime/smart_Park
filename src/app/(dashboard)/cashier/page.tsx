
'use client';

import { useState, useRef, useEffect, useTransition } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Car, Ticket, Clock, DollarSign, Printer, ScanLine, Camera, ScanFace, CarFront } from 'lucide-react';
import { recognizeFace, recognizeLPR } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';


type ParkingSession = {
    id: string;
    type: 'ticket' | 'face' | 'lpr';
    identifier: string;
    entryTime: string;
    duration: string;
    amountDue: number;
    entryImageUrl?: string;
    exitImageUrl?: string;
};

export default function CashierPage() {
  const [ticketId, setTicketId] = useState('');
  const [session, setSession] = useState<ParkingSession | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(true);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
      }
    };

    getCameraPermission();

    return () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, []);

  const handleTicketLookup = () => {
    // Mock data for demonstration
    if (ticketId) {
      setSession({
        id: ticketId,
        type: 'ticket',
        identifier: ticketId,
        entryTime: '10:30 ص',
        duration: 'ساعتان و 15 دقيقة',
        amountDue: 25.0,
      });
    } else {
      setSession(null);
    }
  };

  const handleRecognition = (type: 'face' | 'lpr') => {
    startTransition(async () => {
        const action = type === 'face' ? recognizeFace : recognizeLPR;
        const imageDataUri = captureFrame();
        if (!imageDataUri) {
             toast({
                variant: 'destructive',
                title: 'خطأ في الكاميرا',
                description: 'لا يمكن التقاط صورة. تأكد من أن الكاميرا تعمل.',
            });
            return;
        }
        
        const result = await action(imageDataUri);

        if (result.success && result.data) {
            setSession({
                ...result.data,
                type: type,
                exitImageUrl: imageDataUri,
            });
            toast({ title: 'نجاح', description: `تم التعرف على ${type === 'face' ? 'الوجه' : 'اللوحة'}.` });
        } else {
            setSession(null);
            toast({
                variant: 'destructive',
                title: 'فشل التعرف',
                description: result.error,
            });
        }
    });
  }

  const captureFrame = () => {
    if (videoRef.current) {
        const canvas = document.createElement('canvas');
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        const context = canvas.getContext('2d');
        if (context) {
            context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
            return canvas.toDataURL('image/jpeg');
        }
    }
    return null;
  }
  
  const resetState = () => {
    setSession(null);
    setTicketId('');
  }

  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <Card className="max-w-3xl mx-auto w-full">
        <CardHeader>
          <CardTitle>كشك الكاشير</CardTitle>
          <CardDescription>
            واجهة مخصصة للكاشير لإدارة عمليات الدفع وخروج المركبات.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
        
        <Tabs defaultValue="ticket" className="w-full" onValueChange={resetState}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="ticket"><Ticket className="me-2 h-4 w-4" />تذكرة</TabsTrigger>
              <TabsTrigger value="lpr"><CarFront className="me-2 h-4 w-4" />لوحة ترخيص</TabsTrigger>
              <TabsTrigger value="face"><ScanFace className="me-2 h-4 w-4" />تعرف على الوجه</TabsTrigger>
            </TabsList>
            <TabsContent value="ticket">
                <div className="space-y-2 pt-4">
                    <Label htmlFor="ticket-id">رقم التذكرة</Label>
                    <div className="flex gap-2">
                    <Input
                        id="ticket-id"
                        placeholder="أدخل رقم التذكرة"
                        value={ticketId}
                        onChange={(e) => setTicketId(e.target.value)}
                    />
                    <Button onClick={handleTicketLookup}>بحث</Button>
                    </div>
                </div>
            </TabsContent>
            <TabsContent value="lpr">
                 <div className="space-y-4 pt-4 text-center">
                    <video ref={videoRef} className="w-full aspect-video rounded-md bg-muted" autoPlay muted playsInline />
                     {!hasCameraPermission && (
                        <Alert variant="destructive">
                            <AlertTitle>الكاميرا غير متاحة</AlertTitle>
                            <AlertDescription>
                                يرجى تمكين الوصول إلى الكاميرا في متصفحك.
                            </AlertDescription>
                        </Alert>
                    )}
                    <Button onClick={() => handleRecognition('lpr')} disabled={isPending || !hasCameraPermission} className="w-full">
                        <Camera className="me-2 h-4 w-4" />
                        {isPending ? 'جاري التعرف...' : 'التقاط لوحة الترخيص'}
                    </Button>
                 </div>
            </TabsContent>
            <TabsContent value="face">
                <div className="space-y-4 pt-4 text-center">
                    <video ref={videoRef} className="w-full aspect-video rounded-md bg-muted" autoPlay muted playsInline />
                     {!hasCameraPermission && (
                        <Alert variant="destructive">
                             <AlertTitle>الكاميرا غير متاحة</AlertTitle>
                            <AlertDescription>
                                يرجى تمكين الوصول إلى الكاميرا في متصفحك.
                            </AlertDescription>
                        </Alert>
                    )}
                    <Button onClick={() => handleRecognition('face')} disabled={isPending || !hasCameraPermission} className="w-full">
                        <ScanFace className="me-2 h-4 w-4" />
                        {isPending ? 'جاري التعرف...' : 'التعرف على الوجه'}
                    </Button>
                </div>
            </TabsContent>
        </Tabs>


          <Separator />

          {session ? (
            <div className="space-y-4">
              <h3 className="font-semibold">تفاصيل الموقف - {session.type === 'ticket' ? 'تذكرة' : (session.type === 'lpr' ? 'لوحة' : 'وجه')}: {session.identifier}</h3>
              
               {(session.entryImageUrl || session.exitImageUrl) && (
                <div className="grid grid-cols-2 gap-4">
                    {session.entryImageUrl && (
                        <div className="space-y-2">
                            <Label>صورة الدخول</Label>
                            <Image src={session.entryImageUrl} alt="Entry Image" width={600} height={400} className="rounded-md border aspect-video object-cover" data-ai-hint="car entrance" />
                        </div>
                    )}
                     {session.exitImageUrl && (
                        <div className="space-y-2">
                            <Label>صورة الخروج</Label>
                             <Image src={session.exitImageUrl} alt="Exit Image" width={600} height={400} className="rounded-md border aspect-video object-cover" data-ai-hint="car exit" />
                        </div>
                    )}
                </div>
              )}

              <div className="grid grid-cols-3 gap-4 rounded-lg border p-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">وقت الدخول</p>
                    <p className="font-medium">{session.entryTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Car className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">مدة الوقوف</p>
                    <p className="font-medium">{session.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">المبلغ المستحق</p>
                    <p className="font-bold text-lg text-primary">{session.amountDue.toFixed(2)} ريال</p>
                  </div>
                </div>
              </div>
              
              <Tabs defaultValue="cash" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="cash">نقدي</TabsTrigger>
                  <TabsTrigger value="card">بطاقة ائتمانية</TabsTrigger>
                </TabsList>
                <TabsContent value="cash">
                  <Card>
                    <CardHeader>
                        <CardTitle>الدفع النقدي</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="amount-received">المبلغ المستلم</Label>
                            <Input id="amount-received" type="number" placeholder="0.00" />
                        </div>
                         <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">الباقي</span>
                            <span className="font-bold">0.00 ريال</span>
                        </div>
                    </CardContent>
                    <CardFooter>
                         <Button className="w-full">تأكيد الدفع</Button>
                    </CardFooter>
                  </Card>
                </TabsContent>
                <TabsContent value="card">
                    <Card>
                        <CardHeader>
                            <CardTitle>الدفع بالبطاقة</CardTitle>
                        </CardHeader>
                        <CardContent className="text-center">
                            <ScanLine className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                            <p>في انتظار تمرير البطاقة على الجهاز...</p>
                        </CardContent>
                         <CardFooter>
                            <Button className="w-full">بدء عملية الدفع</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
              </Tabs>
            </div>
          ) : (
             <div className="text-center py-10 text-muted-foreground">
                <Ticket className="h-12 w-12 mx-auto mb-4" />
                <p>أدخل رقم تذكرة أو استخدم الكاميرا للبدء</p>
             </div>
          )}
        </CardContent>
        {session && 
            <CardFooter className="flex gap-2">
                <Button variant="outline" className="w-full">
                    <Printer className="me-2 h-4 w-4" />
                    طباعة إيصال
                </Button>
            </CardFooter>
        }
      </Card>
    </div>
  );
}

    