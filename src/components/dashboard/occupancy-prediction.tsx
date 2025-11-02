'use client';

import { useState, useTransition } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { predictParkingOccupancyAction } from '@/app/actions';
import type { PredictParkingOccupancyOutput } from '@/ai/flows/predict-parking-occupancy';
import { Bot, Loader2, Zap, ArrowRight, TrendingUp, Users, DollarSign } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function OccupancyPrediction() {
  const [isPending, startTransition] = useTransition();
  const [prediction, setPrediction] = useState<PredictParkingOccupancyOutput | null>(null);
  const { toast } = useToast();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = {
      historicalData: formData.get('historicalData') as string,
      weatherConditions: formData.get('weatherConditions') as string,
      events: formData.get('events') as string,
      dayOfWeek: formData.get('dayOfWeek') as string,
      timeOfDay: formData.get('timeOfDay') as string,
    };

    if (!data.dayOfWeek || !data.timeOfDay) {
      toast({
        variant: 'destructive',
        title: 'بيانات ناقصة',
        description: 'يرجى تحديد اليوم والوقت.',
      });
      return;
    }

    setPrediction(null);
    startTransition(async () => {
      const result = await predictParkingOccupancyAction(data);
      if (result.success) {
        setPrediction(result.data!);
      } else {
        toast({
          variant: 'destructive',
          title: 'خطأ في التنبؤ',
          description: result.error,
        });
      }
    });
  };
  
  const PredictionResult = ({ result }: { result: PredictParkingOccupancyOutput }) => (
    <div className="space-y-4">
        <h3 className="font-semibold text-lg text-center">نتائج التنبؤ</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
            <Card>
                <CardHeader className="pb-2">
                    <TrendingUp className="h-6 w-6 mx-auto text-primary"/>
                    <CardTitle className="text-sm font-medium">معدل الإشغال المتوقع</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-2xl font-bold">{result.occupancyRate}%</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="pb-2">
                    <Zap className="h-6 w-6 mx-auto text-primary"/>
                    <CardTitle className="text-sm font-medium">مستوى الثقة</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-2xl font-bold">{result.confidenceLevel}</p>
                </CardContent>
            </Card>
        </div>
        <Card>
            <CardHeader className="flex flex-row items-center gap-2 pb-2">
                <DollarSign className="h-5 w-5 text-muted-foreground"/>
                <CardTitle className="text-sm font-medium">التسعير المقترح</CardTitle>
            </CardHeader>
            <CardContent>
                <p>{result.suggestedPricing}</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center gap-2 pb-2">
                <Users className="h-5 w-5 text-muted-foreground"/>
                <CardTitle className="text-sm font-medium">تخصيص الموارد</CardTitle>
            </CardHeader>
            <CardContent>
                <p>{result.resourceAllocationStrategy}</p>
            </CardContent>
        </Card>
    </div>
  );


  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot />
          التنبؤ بالإشغال بالذكاء الاصطناعي
        </CardTitle>
        <CardDescription>
          استخدم الذكاء الاصطناعي للتنبؤ بمعدلات الإشغال وتحسين الموارد.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="grid gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="dayOfWeek">يوم الأسبوع</Label>
              <Select name="dayOfWeek" required>
                <SelectTrigger id="dayOfWeek">
                  <SelectValue placeholder="اختر يوماً" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="الاثنين">الاثنين</SelectItem>
                  <SelectItem value="الثلاثاء">الثلاثاء</SelectItem>
                  <SelectItem value="الأربعاء">الأربعاء</SelectItem>
                  <SelectItem value="الخميس">الخميس</SelectItem>
                  <SelectItem value="الجمعة">الجمعة</SelectItem>
                  <SelectItem value="السبت">السبت</SelectItem>
                  <SelectItem value="الأحد">الأحد</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="timeOfDay">الوقت من اليوم</Label>
              <Input
                id="timeOfDay"
                name="timeOfDay"
                type="time"
                defaultValue="14:00"
                required
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="weatherConditions">حالة الطقس (اختياري)</Label>
            <Input
              id="weatherConditions"
              name="weatherConditions"
              placeholder="مثال: مشمس، 30 درجة مئوية"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="events">أحداث خاصة (اختياري)</Label>
            <Input
              id="events"
              name="events"
              placeholder="مثال: مباراة كرة قدم في الملعب القريب"
            />
          </div>
           <div className="grid gap-2">
            <Label htmlFor="historicalData">بيانات تاريخية (اختياري)</Label>
            <Textarea
              id="historicalData"
              name="historicalData"
              placeholder="مثال: عادة ما يكون الإشغال 90% في هذا الوقت"
              className="min-h-[60px]"
            />
          </div>
        </CardContent>
        <CardFooter className="flex-col items-stretch gap-4">
          <Button type="submit" disabled={isPending} className="w-full">
            {isPending ? (
              <Loader2 className="me-2 h-4 w-4 animate-spin" />
            ) : (
              <Zap className="me-2 h-4 w-4" />
            )}
            <span>{isPending ? 'جاري التنبؤ...' : 'تنبؤ الآن'}</span>
          </Button>
          {prediction && (
            <div className="mt-4 rounded-lg border bg-slate-50 p-4 dark:bg-slate-800/20">
              <PredictionResult result={prediction} />
            </div>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}
