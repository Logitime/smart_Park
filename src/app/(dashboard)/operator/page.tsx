
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { AutoGateControl } from '@/components/operator/auto-gate-control';

export default function OperatorPage() {
  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <Card>
        <CardHeader>
          <CardTitle>كشك المشغل</CardTitle>
          <CardDescription>
            مراقبة البوابات والتحكم فيها مع التعرف التلقائي على المركبات.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AutoGateControl />
        </CardContent>
      </Card>
    </div>
  );
}

    