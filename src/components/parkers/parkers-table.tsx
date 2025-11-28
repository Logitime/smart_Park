
'use client';

import { useState } from 'react';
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Mail, Edit } from 'lucide-react';
import { parkers, type Parker } from '@/lib/mock-data';
import { EmailGenerator } from './email-generator';

type ParkersTableProps = {
  onEditParker: (parker: Parker) => void;
};

export function ParkersTable({ onEditParker }: ParkersTableProps) {
  const [selectedParkerForEmail, setSelectedParkerForEmail] = useState<Parker | null>(null);
  const [isEmailGeneratorOpen, setIsEmailGeneratorOpen] = useState(false);

  const handleSendEmail = (parker: Parker) => {
    setSelectedParkerForEmail(parker);
    setIsEmailGeneratorOpen(true);
  };
  
  const statusVariant = {
    active: 'default',
    inactive: 'secondary',
    pending: 'outline',
  } as const;

  const statusText = {
    active: 'نشط',
    inactive: 'غير نشط',
    pending: 'قيد الانتظار',
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>إدارة المشتركين</CardTitle>
          <CardDescription>
            عرض وإدارة المشتركين في المواقف طويلة الأجل.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>الاسم</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead className="hidden md:table-cell">رقم الموقف</TableHead>
                <TableHead className="hidden md:table-cell">
                  تاريخ الاستحقاق
                </TableHead>
                <TableHead>
                  <span className="sr-only">الإجراءات</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {parkers.map(parker => (
                <TableRow key={parker.id}>
                  <TableCell className="font-medium">
                    <div className="font-medium">{parker.name}</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                      {parker.email}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[parker.status]}>
                      {statusText[parker.status]}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {parker.spotNumber}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {parker.nextDueDate}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">فتح القائمة</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleSendEmail(parker)}>
                          <Mail className="me-2 h-4 w-4" />
                          <span>إرسال بريد إلكتروني</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onEditParker(parker)}>
                           <Edit className="me-2 h-4 w-4" />
                          <span>تعديل</span>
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

      {selectedParkerForEmail && (
        <EmailGenerator
          parker={selectedParkerForEmail}
          isOpen={isEmailGeneratorOpen}
          setIsOpen={setIsEmailGeneratorOpen}
        />
      )}
    </>
  );
}
