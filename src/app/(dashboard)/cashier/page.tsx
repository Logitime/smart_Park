import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function CashierPage() {
  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <Card>
        <CardHeader>
          <CardTitle>واجهة الكاشير</CardTitle>
          <CardDescription>
            هذه الصفحة مخصصة لواجهة الكاشير لإدارة المدفوعات والمعاملات.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>سيتم بناء محتوى واجهة الكاشير هنا.</p>
        </CardContent>
      </Card>
    </div>
  );
}
