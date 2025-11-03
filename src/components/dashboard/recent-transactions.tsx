'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { transactions } from '@/lib/mock-data';
import Link from 'next/link';
import { Button } from '../ui/button';
import { ArrowUpRight } from 'lucide-react';

const paymentMethodVariant = {
  card: 'default',
  cash: 'secondary',
} as const;

const paymentMethodText = {
    card: 'بطاقة',
    cash: 'نقدي',
};

export function RecentTransactions() {
  const recentTransactions = transactions.slice(0, 5);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
            <CardTitle>آخر المعاملات</CardTitle>
            <CardDescription>
                آخر 5 معاملات تمت في النظام.
            </CardDescription>
        </div>
        <Button asChild size="sm" className="ms-auto gap-1">
            <Link href="/transactions">
                عرض الكل
                <ArrowUpRight className="h-4 w-4" />
            </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>رقم التذكرة</TableHead>
              <TableHead>المبلغ</TableHead>
              <TableHead>الطريقة</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentTransactions.map(transaction => (
              <TableRow key={transaction.id}>
                <TableCell className="font-medium">{transaction.ticketId}</TableCell>
                <TableCell>{transaction.amount.toFixed(2)} ريال</TableCell>
                <TableCell>
                  <Badge variant={paymentMethodVariant[transaction.paymentMethod]}>
                    {paymentMethodText[transaction.paymentMethod]}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
