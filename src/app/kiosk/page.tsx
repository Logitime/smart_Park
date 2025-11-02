import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function KioskPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-8">
      <div className="text-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-24 w-24 mx-auto text-primary mb-4"
        >
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C20.7 7.6 16.3 4 11 4 6.8 4 3.7 6.5 2.5 10.4c-.8.2-1.5 1-1.5 1.9v3c0 .6.4 1 1 1h2" />
          <path d="M12 10v6" />
          <path d="M5 17v-5c0-.6.4-1 1-1h1" />
          <path d="M17 17v-5c0-.6.4-1 1-1h1" />
        </svg>
        <h1 className="text-4xl font-bold font-headline mb-2">
          موقف السيارات الذكي
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          واجهة عرض الكشك
        </p>
        <div className="text-6xl font-bold text-green-500 mb-4">
          <span className="text-8xl">58</span>
          <span className="text-4xl">/ 480</span>
        </div>
        <p className="text-2xl text-muted-foreground">موقف شاغر</p>

        <Button asChild className="mt-12">
            <Link href="/">العودة إلى لوحة التحكم</Link>
        </Button>
      </div>
    </div>
  );
}
