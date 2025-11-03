
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Car, Ticket, Clock, DollarSign, Printer, ScanLine } from 'lucide-react';

export default function CashierPage() {
  const [ticketId, setTicketId] = useState('');
  const [session, setSession] = useState<null | {
    entryTime: string;
    duration: string;
    amountDue: number;
  }>(null);

  const handleLookup = () => {
    // Mock data for demonstration
    if (ticketId) {
      setSession({
        entryTime: '10:30 ص',
        duration: 'ساعتان و 15 دقيقة',
        amountDue: 25.0,
      });
    } else {
      setSession(null);
    }
  };

  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <Card className="max-w-2xl mx-auto w-full">
        <CardHeader>
          <CardTitle>واجهة الكاشير</CardTitle>
          <CardDescription>
            إدارة المدفوعات والمعاملات للمركبات المغادرة.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="ticket-id">رقم التذكرة أو لوحة السيارة</Label>
            <div className="flex gap-2">
              <Input
                id="ticket-id"
                placeholder="أدخل رقم التذكرة أو اللوحة"
                value={ticketId}
                onChange={(e) => setTicketId(e.target.value)}
              />
              <Button onClick={handleLookup}>بحث</Button>
            </div>
          </div>

          <Separator />

          {session ? (
            <div className="space-y-4">
              <h3 className="font-semibold">تفاصيل الموقف</h3>
              <div className="grid grid-cols-3 gap-4 rounded-lg border p-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">وقت الدخول</p>
                    <p className="font-medium">{session.entryTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Car className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">مدة الوقوف</p>
                    <p className="font-medium">{session.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">المبلغ المستحق</p>
                    <p className="font-bold text-lg text-primary">{session.amountDue.toFixed(2)} ريال</p>
                  </div>
                </div>
              </div>
              
              <Tabs defaultValue="cash" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="cash">نقدي</TabsTrigger>
                  <TabsTrigger value="card">بطاقة ائتمانية</TabsTrigger>
                </TabsList>
                <TabsContent value="cash">
                  <Card>
                    <CardHeader>
                        <CardTitle>الدفع النقدي</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="amount-received">المبلغ المستلم</Label>
                            <Input id="amount-received" type="number" placeholder="0.00" />
                        </div>
                         <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">الباقي</span>
                            <span className="font-bold">0.00 ريال</span>
                        </div>
                    </CardContent>
                    <CardFooter>
                         <Button className="w-full">تأكيد الدفع</Button>
                    </CardFooter>
                  </Card>
                </TabsContent>
                <TabsContent value="card">
                    <Card>
                        <CardHeader>
                            <CardTitle>الدفع بالبطاقة</CardTitle>
                        </CardHeader>
                        <CardContent className="text-center">
                            <ScanLine className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                            <p>في انتظار تمرير البطاقة على الجهاز...</p>
                        </CardContent>
                         <CardFooter>
                            <Button className="w-full">بدء عملية الدفع</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
              </Tabs>
            </div>
          ) : (
             <div className="text-center py-10 text-muted-foreground">
                <Ticket className="h-12 w-12 mx-auto mb-4" />
                <p>أدخل رقم تذكرة للبدء</p>
             </div>
          )}
        </CardContent>
        {session && 
            <CardFooter className="flex gap-2">
                <Button variant="outline" className="w-full">
                    <Printer className="me-2 h-4 w-4" />
                    طباعة إيصال
                </Button>
            </CardFooter>
        }
      </Card>
    </div>
  );
}
