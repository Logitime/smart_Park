'use client';

import { useState, useEffect } from 'react';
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
import { Badge } from '@/components/ui/badge';
import { transactions, type Transaction } from '@/lib/mock-data';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Printer } from 'lucide-react';

const paymentMethodVariant = {
  card: 'default',
  cash: 'secondary',
} as const;

const paymentMethodText = {
    card: 'بطاقة',
    cash: 'نقدي',
};

// Component to safely render dates on the client
function ClientSideDate({ timestamp }: { timestamp: string }) {
  const [dateString, setDateString] = useState('');

  useEffect(() => {
    setDateString(new Date(timestamp).toLocaleString('ar-SA'));
  }, [timestamp]);

  // Return a placeholder or null during server-side rendering and initial client-side render
  return <>{dateString || null}</>;
}


export function TransactionsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>سجل المعاملات</CardTitle>
        <CardDescription>
          عرض جميع المعاملات المالية التي تمت في النظام.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>رقم المعاملة</TableHead>
              <TableHead>رقم التذكرة</TableHead>
              <TableHead>المبلغ</TableHead>
              <TableHead>طريقة الدفع</TableHead>
              <TableHead className="hidden md:table-cell">الكاشير</TableHead>
              <TableHead className="hidden md:table-cell">الوقت</TableHead>
              <TableHead>
                <span className="sr-only">الإجراءات</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map(transaction => (
              <TableRow key={transaction.id}>
                <TableCell className="font-mono text-xs">{transaction.id}</TableCell>
                <TableCell className="font-medium">{transaction.ticketId}</TableCell>
                <TableCell>{transaction.amount.toFixed(2)} ريال</TableCell>
                <TableCell>
                  <Badge variant={paymentMethodVariant[transaction.paymentMethod]}>
                    {paymentMethodText[transaction.paymentMethod]}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">{transaction.cashierName}</TableCell>
                <TableCell className="hidden md:table-cell">
                  <ClientSideDate timestamp={transaction.timestamp} />
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">فتح القائمة</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Printer className="me-2 h-4 w-4" />
                        <span>طباعة إيصال</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
