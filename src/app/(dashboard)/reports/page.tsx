import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function ReportsPage() {
  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <Card>
        <CardHeader>
          <CardTitle>التقارير</CardTitle>
          <CardDescription>
            هذه الصفحة مخصصة لعرض وإنشاء تقارير مفصلة حول النظام.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>سيتم بناء محتوى صفحة التقارير هنا.</p>
        </CardContent>
      </Card>
    </div>
  );
}
