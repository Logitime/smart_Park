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
import { Button } from '@/components/ui/button';
import { systemUsers } from '@/lib/mock-data';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { Badge } from '../ui/badge';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '../ui/dropdown-menu';

export function UsersSettings() {

    const roleVariant = {
        admin: 'destructive',
        cashier: 'default',
        operator: 'secondary',
    } as const;
    
    const roleText = {
        admin: 'مدير',
        cashier: 'كاشير',
        operator: 'مشغل',
    };

    const statusVariant = {
        active: 'default',
        inactive: 'secondary',
      } as const;

      const statusText = {
        active: 'نشط',
        inactive: 'غير نشط',
      };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle>إدارة المستخدمين</CardTitle>
                <CardDescription>إضافة وتعديل مستخدمي النظام وأدوارهم.</CardDescription>
            </div>
            <Button size="sm" className="h-8 gap-1">
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                إضافة مستخدم
                </span>
            </Button>
        </div>
      </CardHeader>
      <CardContent>
      <Table>
            <TableHeader>
              <TableRow>
                <TableHead>الاسم</TableHead>
                <TableHead>الدور</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead>
                  <span className="sr-only">الإجراءات</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {systemUsers.map(user => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">
                    <div>{user.name}</div>
                    <div className="text-sm text-muted-foreground">{user.email}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={roleVariant[user.role]}>
                      {roleText[user.role]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                  <Badge variant={statusVariant[user.status]} className={user.status === 'active' ? 'bg-green-500' : ''}>
                      {statusText[user.status]}
                    </Badge>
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
                        <DropdownMenuItem>
                          تعديل
                        </DropdownMenuItem>
                         <DropdownMenuItem>
                          إعادة تعيين كلمة المرور
                        </DropdownMenuItem>
                         <DropdownMenuItem className="text-red-600">
                          حذف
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
