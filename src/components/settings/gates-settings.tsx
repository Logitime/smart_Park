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
import { gates, zones } from '@/lib/mock-data';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { Badge } from '../ui/badge';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '../ui/dropdown-menu';
import { cn } from '@/lib/utils';

export function GatesSettings() {

    const getZoneName = (zoneId: string | undefined) => {
        if (!zoneId) return 'غير محدد';
        return zones.find(z => z.id === zoneId)?.name || 'غير محدد';
    }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle>إدارة البوابات</CardTitle>
                <CardDescription>ربط البوابات بالمناطق وتكوينها.</CardDescription>
            </div>
            <Button size="sm" className="h-8 gap-1">
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                إضافة بوابة
                </span>
            </Button>
        </div>
      </CardHeader>
      <CardContent>
      <Table>
            <TableHeader>
              <TableRow>
                <TableHead>اسم البوابة</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead>المنطقة</TableHead>
                <TableHead>
                  <span className="sr-only">الإجراءات</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {gates.map(gate => (
                <TableRow key={gate.id}>
                  <TableCell className="font-medium">
                    {gate.name}
                  </TableCell>
                  <TableCell>
                  <Badge
                    variant={gate.status === 'online' ? 'default' : 'destructive'}
                    className={cn(
                      gate.status === 'online' && 'bg-green-500 hover:bg-green-600'
                    )}
                  >
                    {gate.status === 'online' ? 'متصل' : 'غير متصل'}
                  </Badge>
                  </TableCell>
                  <TableCell>
                    {getZoneName(gate.zoneId)}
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
                          إعادة تشغيل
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
