'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import {
  Ticket,
  CarFront,
  ScanFace,
  LogIn,
  LogOut,
  Camera,
  QrCode,
  ArrowRight,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';

type KioskMode = 'entry' | 'exit';
type RecognitionMethod = 'ticket' | 'lpr' | 'face';

// Mocked settings
const settings = {
  recognitionMethod: 'lpr' as RecognitionMethod,
  companyName: 'ParkPay',
};

const recognitionMethodConfig = {
    ticket: {
        Icon: QrCode,
        entryVerb: 'إصدار تذكرة',
        exitVerb: 'مسح التذكرة'
    },
    lpr: {
        Icon: CarFront,
        entryVerb: 'التقاط لوحة الترخيص',
        exitVerb: 'التعرف على لوحة الترخيص'
    },
    face: {
        Icon: ScanFace,
        entryVerb: 'التقاط صورة الوجه',
        exitVerb: 'التعرف على الوجه'
    }
}


export default function KioskPage() {
  const [mode, setMode] = useState<KioskMode>('entry');
  const [step, setStep] = useState<'idle' | 'processing' | 'result'>('idle');
  const [session, setSession] = useState<any | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const { toast } = useToast();

  const activeMethod = settings.recognitionMethod;
  const MethodIcon = recognitionMethodConfig[activeMethod].Icon;

  useEffect(() => {
    if (activeMethod === 'lpr' || activeMethod === 'face') {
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
    }
  }, [activeMethod]);
  
  const handleAction = () => {
    setStep('processing');
    
    // Simulate API call and process
    setTimeout(() => {
        if (mode === 'entry') {
             setSession({
                id: `entry_${Date.now()}`,
                entryTime: new Date().toLocaleTimeString('ar-SA'),
                message: "تم تسجيل الدخول بنجاح. أهلاً بك!",
                ticketUrl: "https://picsum.photos/seed/qrcode/200/200"
            });
        } else {
            setSession({
                id: 'exit_123',
                entryTime: '10:30 ص',
                duration: 'ساعتان و 15 دقيقة',
                amountDue: 25.0,
            });
        }
        setStep('result');
    }, 1500);
  };
  
  const handlePayment = () => {
    setStep('processing');
    setTimeout(() => {
        toast({ title: 'تم الدفع بنجاح', description: 'شكراً لاستخدامكم مواقفنا. نرجو لكم قيادة آمنة.'});
        reset();
    }, 2000);
  }

  const reset = () => {
    setStep('idle');
    setSession(null);
  };
  
  const WelcomeScreen = () => (
      <div className="text-center">
        <div className="flex justify-center mb-6">
            <MethodIcon className="h-24 w-24 text-primary" />
        </div>
        <h1 className="text-4xl font-bold mb-2">أهلاً بكم في {settings.companyName}</h1>
        <p className="text-xl text-muted-foreground mb-8">
            {mode === 'entry' ? 'يرجى المتابعة لتسجيل الدخول' : 'يرجى المتابعة لدفع الرسوم و الخروج'}
        </p>
        <Button size="lg" className="h-14 text-xl" onClick={handleAction}>
            {mode === 'entry' ? recognitionMethodConfig[activeMethod].entryVerb : recognitionMethodConfig[activeMethod].exitVerb}
            <ArrowRight className="ms-2 h-6 w-6" />
        </Button>
      </div>
  );
  
  const CameraScreen = () => (
      <div className="text-center w-full max-w-md">
        <video ref={videoRef} className="w-full aspect-video rounded-md bg-muted mb-4" autoPlay muted playsInline />
         {!hasCameraPermission && (
            <Alert variant="destructive">
                <AlertTitle>الكاميرا غير متاحة</AlertTitle>
                <AlertDescription>
                    يرجى تمكين الوصول إلى الكاميرا في متصفحك.
                </AlertDescription>
            </Alert>
        )}
        <Button size="lg" className="h-14 text-xl w-full" onClick={handleAction} disabled={!hasCameraPermission}>
            <Camera className="me-2 h-5 w-5" />
            {mode === 'entry' ? recognitionMethodConfig[activeMethod].entryVerb : recognitionMethodConfig[activeMethod].exitVerb}
        </Button>
      </div>
  );
  
  const EntryResultScreen = () => (
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">{session.message}</h2>
        {activeMethod === 'ticket' && session.ticketUrl && (
            <div className="flex flex-col items-center">
                <p className="text-muted-foreground mb-4">يرجى أخذ التذكرة أو مسح الـ QR Code</p>
                <Image src={session.ticketUrl} alt="QR Code" width={200} height={200} className="rounded-md border p-2" data-ai-hint="qr code" />
            </div>
        )}
        <p className="mt-4">وقت الدخول: {session.entryTime}</p>
        <Button onClick={reset} className="mt-8">شاشة البداية</Button>
      </div>
  );
  
  const ExitResultScreen = () => (
    <Card className="w-full max-w-sm text-center">
        <CardHeader>
            <CardTitle>تفاصيل الرسوم</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-2 text-sm">
                <p className="text-muted-foreground text-right">وقت الدخول:</p>
                <p className="font-medium text-left">{session.entryTime}</p>
                 <p className="text-muted-foreground text-right">مدة الوقوف:</p>
                <p className="font-medium text-left">{session.duration}</p>
            </div>
            <div className="space-y-2 pt-4">
                <p className="text-muted-foreground">المبلغ المستحق</p>
                <p className="font-bold text-5xl text-primary">{session.amountDue.toFixed(2)} ريال</p>
            </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
            <Button size="lg" className="w-full h-12 text-lg" onClick={handlePayment}>الدفع الآن</Button>
            <Button variant="ghost" onClick={reset}>إلغاء</Button>
        </CardFooter>
    </Card>
  );
  
  const renderContent = () => {
    if(step === 'processing') {
        return <div className="text-center"><p className="text-2xl">...جاري المعالجة</p></div>;
    }
    
    if(step === 'result') {
        return mode === 'entry' ? <EntryResultScreen /> : <ExitResultScreen />;
    }
    
    // Idle step
    if (activeMethod === 'lpr' || activeMethod === 'face') {
        return <CameraScreen />;
    }
    
    return <WelcomeScreen />;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-muted p-4 relative">
       <div className="absolute top-4 left-4">
        <Button asChild variant="outline">
          <Link href="/">لوحة التحكم</Link>
        </Button>
      </div>
      <div className="absolute top-4 right-4">
        <Tabs value={mode} onValueChange={(v) => { setMode(v as KioskMode); reset(); }} className="w-[200px]">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="entry"><LogIn className="me-2 h-4 w-4" /> دخول</TabsTrigger>
            <TabsTrigger value="exit"><LogOut className="me-2 h-4 w-4" /> خروج</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      
      <div className="flex flex-1 items-center justify-center w-full">
         {renderContent()}
      </div>

    </div>
  );
}
