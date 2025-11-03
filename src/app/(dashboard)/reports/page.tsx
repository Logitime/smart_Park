'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DateRangePicker } from '@/components/reports/date-range-picker';
import { FinancialReport } from '@/components/reports/financial-report';
import { CashierShiftsReport } from '@/components/reports/cashier-shift-report';
import { File } from 'lucide-react';

export default function ReportsPage() {
  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">التقارير</h1>
          <p className="text-muted-foreground">
            عرض وتحليل البيانات المالية وتقارير الورديات.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <DateRangePicker />
          <Button variant="outline" className="h-9 gap-1">
            <File className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              تصدير
            </span>
          </Button>
        </div>
      </div>
      <Tabs defaultValue="financial">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="financial">التقارير المالية</TabsTrigger>
          <TabsTrigger value="shifts">ورديات الكاشير</TabsTrigger>
        </TabsList>
        <TabsContent value="financial">
          <FinancialReport />
        </TabsContent>
        <TabsContent value="shifts">
          <CashierShiftsReport />
        </TabsContent>
      </Tabs>
    </div>
  );
}
