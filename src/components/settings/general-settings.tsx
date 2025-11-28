'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Ticket, CarFront, ScanFace } from 'lucide-react';

export function GeneralSettings() {
  const { toast } = useToast();

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    toast({
      title: 'تم الحفظ',
      description: 'تم حفظ الإعدادات بنجاح.',
    });
  };

  return (
    <form onSubmit={handleSave}>
      <Card>
        <CardHeader>
          <CardTitle>الإعدادات العامة</CardTitle>
          <CardDescription>
            إدارة إعدادات النظام الأساسية والتفضيلات.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">طريقة الدخول الأساسية</h3>
            <RadioGroup defaultValue="ticket" name="recognitionMethod">
              <div className="grid gap-4 md:grid-cols-3">
                <Label
                  htmlFor="method-ticket"
                  className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <RadioGroupItem
                    value="ticket"
                    id="method-ticket"
                    className="sr-only"
                  />
                  <Ticket className="mb-3 h-6 w-6" />
                  تذكرة / QR Code
                </Label>
                <Label
                  htmlFor="method-lpr"
                  className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <RadioGroupItem
                    value="lpr"
                    id="method-lpr"
                    className="sr-only"
                  />
                  <CarFront className="mb-3 h-6 w-6" />
                  لوحة الترخيص
                </Label>
                <Label
                  htmlFor="method-face"
                  className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <RadioGroupItem
                    value="face"
                    id="method-face"
                    className="sr-only"
                  />
                  <ScanFace className="mb-3 h-6 w-6" />
                  التعرف على الوجه
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="text-lg font-medium">معلومات الشركة</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="companyName">اسم الشركة</Label>
                <Input id="companyName" defaultValue="ParkPay" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency">العملة</Label>
                <Input id="currency" defaultValue="ريال" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="vatRate">نسبة ضريبة القيمة المضافة (%)</Label>
                <Input id="vatRate" type="number" defaultValue="15" />
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit">حفظ التغييرات</Button>
        </CardFooter>
      </Card>
    </form>
  );
}
