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
  LogIn,
  LogOut,
  Camera,
  QrCode,
  ArrowRight,
  CarFront,
  ScanFace,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';

type KioskMode = 'entry' | 'exit';
type RecognitionMethod = 'ticket' | 'lpr' | 'face';
type KioskStep = 'idle' | 'processing' | 'result';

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
  const [step, setStep] = useState<KioskStep>('idle');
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
      <CardContent className="flex flex-col items-center justify-center text-center p-8 md:p-12">
        <div className="mb-6 rounded-full bg-primary/10 p-4 text-primary">
            <MethodIcon className="h-16 w-16" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">أهلاً بكم في {settings.companyName}</h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-sm">
            {mode === 'entry' ? 'يرجى المتابعة لتسجيل الدخول وبدء جلسة الوقوف الخاصة بك.' : 'يرجى المتابعة لدفع الرسوم المطلوبة والخروج بأمان.'}
        </p>
        <Button size="lg" className="h-14 text-xl w-full max-w-xs" onClick={handleAction}>
            {mode === 'entry' ? recognitionMethodConfig[activeMethod].entryVerb : recognitionMethodConfig[activeMethod].exitVerb}
            <ArrowRight className="ms-3 h-6 w-6" />
        </Button>
      </CardContent>
  );
  
  const CameraScreen = () => (
      <CardContent className="flex flex-col items-center justify-center text-center p-8 md:p-12 w-full">
         <h1 className="text-3xl md:text-4xl font-bold mb-4">
             {mode === 'entry' ? 'تسجيل الدخول' : 'تسجيل الخروج'}
         </h1>
         <p className="text-lg text-muted-foreground mb-6">
            يرجى النظر إلى الكاميرا للتعرف على {activeMethod === 'lpr' ? 'لوحة الترخيص' : 'الوجه'}.
         </p>
        <video ref={videoRef} className="w-full max-w-lg aspect-video rounded-lg bg-muted mb-6 shadow-inner" autoPlay muted playsInline />
         {!hasCameraPermission && (
            <Alert variant="destructive" className="max-w-lg">
                <AlertTitle>الكاميرا غير متاحة</AlertTitle>
                <AlertDescription>
                    يرجى تمكين الوصول إلى الكاميرا في متصفحك.
                </AlertDescription>
            </Alert>
        )}
        <Button size="lg" className="h-14 text-xl w-full max-w-xs mt-4" onClick={handleAction} disabled={!hasCameraPermission}>
            <Camera className="me-3 h-6 w-6" />
            {mode === 'entry' ? recognitionMethodConfig[activeMethod].entryVerb : recognitionMethodConfig[activeMethod].exitVerb}
        </Button>
      </CardContent>
  );

  const ProcessingScreen = () => (
     <CardContent className="flex flex-col items-center justify-center text-center p-8 md:p-12 h-96">
        <Loader2 className="h-16 w-16 text-primary animate-spin mb-6" />
        <h2 className="text-2xl font-semibold text-muted-foreground">...جاري المعالجة</h2>
        <p className="text-muted-foreground mt-2">يرجى الانتظار قليلاً.</p>
     </CardContent>
  );
  
  const EntryResultScreen = () => (
      <CardContent className="flex flex-col items-center justify-center text-center p-8 md:p-12">
        <CheckCircle className="h-20 w-20 text-green-500 mb-6" />
        <h2 className="text-3xl font-bold mb-4">{session.message}</h2>
        {activeMethod === 'ticket' && session.ticketUrl && (
            <div className="flex flex-col items-center my-6">
                <p className="text-muted-foreground mb-4">يرجى أخذ التذكرة أو مسح الـ QR Code</p>
                <div className="bg-white p-2 rounded-lg border shadow-sm">
                    <Image src={session.ticketUrl} alt="QR Code" width={180} height={180} data-ai-hint="qr code" />
                </div>
            </div>
        )}
        <p className="text-lg text-muted-foreground mt-4">وقت الدخول: <span className="font-semibold text-foreground">{session.entryTime}</span></p>
        <Button onClick={reset} className="mt-8 w-full max-w-xs" variant="outline">شاشة البداية</Button>
      </CardContent>
  );
  
  const ExitResultScreen = () => (
    <CardContent className="w-full max-w-sm text-center p-6">
        <CardHeader className="p-2">
            <CardTitle className="text-2xl">تفاصيل الرسوم</CardTitle>
        </CardHeader>
        <div className="my-6 space-y-4">
            <div className="flex justify-between items-center text-lg">
                <p className="text-muted-foreground">وقت الدخول:</p>
                <p className="font-medium text-left">{session.entryTime}</p>
            </div>
            <div className="flex justify-between items-center text-lg">
                 <p className="text-muted-foreground">مدة الوقوف:</p>
                <p className="font-medium text-left">{session.duration}</p>
            </div>
        </div>
        <div className="space-y-2 py-6 border-t border-b">
            <p className="text-muted-foreground text-lg">المبلغ المستحق</p>
            <p className="font-bold text-6xl text-primary">{session.amountDue.toFixed(2)}</p>
            <p className="text-muted-foreground -mt-2">ريال</p>
        </div>
        <CardFooter className="flex flex-col gap-3 px-0 pt-6">
            <Button size="lg" className="w-full h-14 text-xl" onClick={handlePayment}>الدفع الآن</Button>
            <Button variant="ghost" onClick={reset}>إلغاء</Button>
        </CardFooter>
    </CardContent>
  );
  
  const renderContent = () => {
    if(step === 'processing') {
        return <ProcessingScreen />;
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
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-background to-muted/50 p-4 relative font-body">
       <div className="absolute top-4 left-4 z-10">
        <Button asChild variant="outline">
          <Link href="/">لوحة التحكم</Link>
        </Button>
      </div>
      <div className="absolute top-4 right-4 z-10">
        <Tabs value={mode} onValueChange={(v) => { setMode(v as KioskMode); reset(); }} className="w-[200px]">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="entry" className="gap-2"><LogIn className="h-4 w-4" /> دخول</TabsTrigger>
            <TabsTrigger value="exit" className="gap-2"><LogOut className="h-4 w-4" /> خروج</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      
      <main className="flex flex-1 items-center justify-center w-full py-20">
         <Card className="w-full max-w-2xl shadow-2xl rounded-2xl overflow-hidden">
            {renderContent()}
         </Card>
      </main>

    </div>
  );
}
