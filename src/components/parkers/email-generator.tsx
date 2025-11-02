'use client';

import { useState, useTransition, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { type Parker } from '@/lib/mock-data';
import { generateParkerEmailAction } from '@/app/actions';
import type { GenerateParkerEmailOutput } from '@/ai/flows/generate-parker-email';
import { Bot, Loader2, Copy, Send } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type EmailGeneratorProps = {
  parker: Parker;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

export function EmailGenerator({ parker, isOpen, setIsOpen }: EmailGeneratorProps) {
  const [isPending, startTransition] = useTransition();
  const [generatedEmail, setGeneratedEmail] = useState<GenerateParkerEmailOutput | null>(null);
  const [formData, setFormData] = useState<Parker>(parker);
  const { toast } = useToast();

  useEffect(() => {
    setFormData(parker);
    setGeneratedEmail(null);
  }, [parker]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerateEmail = () => {
    startTransition(async () => {
      const result = await generateParkerEmailAction({
        parkerName: formData.name,
        parkerEmail: formData.email,
        accountStatus: formData.status,
        accountBalance: formData.accountBalance,
        lastPaymentDate: formData.lastPaymentDate,
        nextDueDate: formData.nextDueDate,
        parkingSpotNumber: formData.spotNumber,
      });

      if (result.success) {
        setGeneratedEmail(result.data!);
        toast({ title: 'نجاح', description: 'تم إنشاء البريد الإلكتروني بنجاح.' });
      } else {
        toast({
          variant: 'destructive',
          title: 'خطأ',
          description: result.error,
        });
      }
    });
  };
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: 'تم النسخ', description: 'تم نسخ المحتوى إلى الحافظة.' });
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bot />
            إنشاء بريد إلكتروني بالذكاء الاصطناعي
          </DialogTitle>
          <DialogDescription>
            أنشئ بريدًا إلكترونيًا احترافيًا للمشترك '{parker.name}'.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto px-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label htmlFor="parkerName">اسم المشترك</Label>
                <Input id="parkerName" name="parkerName" value={formData.name} onChange={handleInputChange} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="parkerEmail">البريد الإلكتروني</Label>
                <Input id="parkerEmail" name="parkerEmail" type="email" value={formData.email} onChange={handleInputChange} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label htmlFor="accountStatus">حالة الحساب</Label>
                <Select name="accountStatus" value={formData.status} onValueChange={(value) => handleSelectChange('status', value)}>
                    <SelectTrigger>
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="active">نشط</SelectItem>
                        <SelectItem value="inactive">غير نشط</SelectItem>
                        <SelectItem value="pending">قيد الانتظار</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="space-y-2">
                <Label htmlFor="accountBalance">رصيد الحساب</Label>
                <Input id="accountBalance" name="accountBalance" type="number" value={formData.accountBalance} onChange={handleInputChange} />
            </div>
          </div>
          {/* Add more fields as needed */}

          {generatedEmail && (
            <div className="mt-4 space-y-4 rounded-lg border bg-slate-50 p-4 dark:bg-slate-800/20">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                    <Label htmlFor="subject">الموضوع</Label>
                    <Button variant="ghost" size="icon" onClick={() => copyToClipboard(generatedEmail.subject)}>
                        <Copy className="h-4 w-4" />
                    </Button>
                </div>
                <Input id="subject" value={generatedEmail.subject} readOnly />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                    <Label htmlFor="body">نص البريد</Label>
                    <Button variant="ghost" size="icon" onClick={() => copyToClipboard(generatedEmail.body)}>
                        <Copy className="h-4 w-4" />
                    </Button>
                </div>
                <Textarea id="body" value={generatedEmail.body} readOnly className="h-32" />
              </div>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button type="button" onClick={handleGenerateEmail} disabled={isPending}>
            {isPending ? (
              <Loader2 className="me-2 h-4 w-4 animate-spin" />
            ) : (
              <Bot className="me-2 h-4 w-4" />
            )}
            {generatedEmail ? 'إعادة إنشاء' : 'إنشاء البريد'}
          </Button>
          {generatedEmail && (
            <Button type="button" variant="secondary">
                <Send className="me-2 h-4 w-4" />
                إرسال
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
