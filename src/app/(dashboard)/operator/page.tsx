import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function OperatorPage() {
  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <Card>
        <CardHeader>
          <CardTitle>واجهة المشغل</CardTitle>
          <CardDescription>
            هذه الصفحة مخصصة لمشغلي البوابات للتحكم في الدخول والخروج.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>سيتم بناء محتوى واجهة المشغل هنا.</p>
        </CardContent>
      </Card>
    </div>
  );
}
