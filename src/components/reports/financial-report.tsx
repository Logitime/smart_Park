'use client';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { RevenueCard } from '@/components/dashboard/revenue-card';
import {
  DollarSign,
  CreditCard,
  Banknote,
  TrendingUp,
} from 'lucide-react';
import { OccupancyChart } from '../dashboard/occupancy-chart';

export function FinancialReport() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <RevenueCard
          title="إجمالي الإيرادات"
          amount="9,854.00 ريال"
          Icon={DollarSign}
        />
        <RevenueCard
          title="مدفوعات البطاقات"
          amount="6,543.50 ريال"
          Icon={CreditCard}
        />
        <RevenueCard
          title="مدفوعات نقدية"
          amount="3,310.50 ريال"
          Icon={Banknote}
        />
        <RevenueCard
          title="متوسط ​​المعاملة"
          amount="35.20 ريال"
          Icon={TrendingUp}
        />
      </div>
      <OccupancyChart />
    </div>
  );
}
