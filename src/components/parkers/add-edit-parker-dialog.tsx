
'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { type Parker } from '@/lib/mock-data';

type AddEditParkerDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (parker: Parker) => void;
  parker: Parker | null;
};

const emptyParker: Omit<Parker, 'id'> = {
    name: '',
    email: '',
    plateNumber: '',
    spotNumber: '',
    status: 'pending',
    accountBalance: 0,
    lastPaymentDate: '',
    nextDueDate: '',
};

export function AddEditParkerDialog({ isOpen, onClose, onSave, parker }: AddEditParkerDialogProps) {
  const [formData, setFormData] = useState<Omit<Parker, 'id'>>(parker || emptyParker);
  const { toast } = useToast();

  useEffect(() => {
    setFormData(parker || emptyParker);
  }, [parker, isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: Parker['status']) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      toast({
        variant: 'destructive',
        title: 'بيانات ناقصة',
        description: 'يرجى إدخال الاسم والبريد الإلكتروني على الأقل.',
      });
      return;
    }
    onSave({ ...formData, id: parker?.id || `usr_${Date.now()}` });
    toast({
        title: 'تم الحفظ بنجاح',
        description: `تم حفظ بيانات المشترك ${formData.name}.`,
    })
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
            <DialogHeader>
            <DialogTitle>{parker ? 'تعديل مشترك' : 'إضافة مشترك جديد'}</DialogTitle>
            <DialogDescription>
                {parker ? `تعديل بيانات ${parker.name}.` : 'أدخل بيانات المشترك الجديد.'}
            </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">الاسم</Label>
                <Input id="name" name="name" value={formData.name} onChange={handleInputChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">البريد الإلكتروني</Label>
                <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="plateNumber" className="text-right">رقم اللوحة</Label>
                <Input id="plateNumber" name="plateNumber" value={formData.plateNumber} onChange={handleInputChange} className="col-span-3" />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="spotNumber" className="text-right">رقم الموقف</Label>
                <Input id="spotNumber" name="spotNumber" value={formData.spotNumber} onChange={handleInputChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="status" className="text-right">الحالة</Label>
                 <Select name="status" value={formData.status} onValueChange={(value: Parker['status']) => handleSelectChange('status', value)}>
                    <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="اختر الحالة" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="active">نشط</SelectItem>
                        <SelectItem value="inactive">غير نشط</SelectItem>
                        <SelectItem value="pending">قيد الانتظار</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button type="button" variant="secondary">إلغاء</Button>
                </DialogClose>
                <Button type="submit">حفظ</Button>
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
