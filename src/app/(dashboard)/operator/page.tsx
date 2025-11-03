import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { GateControl } from '@/components/dashboard/gate-control';

export default function OperatorPage() {
  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
        <GateControl />
    </div>
  );
}
