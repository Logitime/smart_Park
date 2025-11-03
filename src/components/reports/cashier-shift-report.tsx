'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cashierShifts } from '@/lib/mock-data';

// Helper to format dates on the client
function ClientSideDateTime({ timestamp }: { timestamp: string }) {
    const [dateString, setDateString] = React.useState('');
  
    React.useEffect(() => {
      setDateString(new Date(timestamp).toLocaleString('ar-SA', {
        dateStyle: 'short',
        timeStyle: 'short',
      }));
    }, [timestamp]);
  
    return <>{dateString || null}</>;
  }

export function CashierShiftsReport() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>تقرير ورديات الكاشير</CardTitle>
        <CardDescription>
          ملخص نشاط الكاشير خلال الورديات المحددة.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>اسم الكاشير</TableHead>
              <TableHead>بداية الوردية</TableHead>
              <TableHead>نهاية الوردية</TableHead>
              <TableHead>عدد المعاملات</TableHead>
              <TableHead>المبلغ النقدي</TableHead>
              <TableHead>مبلغ البطاقة</TableHead>
              <TableHead>الإجمالي</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cashierShifts.map(shift => (
              <TableRow key={shift.id}>
                <TableCell className="font-medium">{shift.cashierName}</TableCell>
                <TableCell>
                    <ClientSideDateTime timestamp={shift.shiftStart} />
                </TableCell>
                 <TableCell>
                    <ClientSideDateTime timestamp={shift.shiftEnd} />
                </TableCell>
                <TableCell>{shift.transactionsCount}</TableCell>
                <TableCell>{shift.cashCollected.toFixed(2)} ريال</TableCell>
                <TableCell>{shift.cardCollected.toFixed(2)} ريال</TableCell>
                <TableCell className="font-semibold">{shift.totalCollected.toFixed(2)} ريال</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

// Add react to scope
import * as React from 'react';
