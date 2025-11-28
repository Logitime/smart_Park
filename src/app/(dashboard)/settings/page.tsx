'use client';

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GeneralSettings } from '@/components/settings/general-settings';
import { FeesSettings } from '@/components/settings/fees-settings';
import { UsersSettings } from '@/components/settings/users-settings';
import { GatesSettings } from '@/components/settings/gates-settings';
import { ShiftsSettings } from '@/components/settings/shifts-settings';
import { ZonesSettings } from '@/components/settings/zones-settings';
import {
  Settings,
  DollarSign,
  Users,
  DoorOpen,
  Clock,
  Map,
} from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <Card>
        <CardHeader>
          <CardTitle>الإعدادات</CardTitle>
          <CardDescription>
            إدارة إعدادات النظام والتفضيلات العامة.
          </CardDescription>
        </CardHeader>
      </Card>
      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-6">
          <TabsTrigger value="general">
            <Settings className="me-2 h-4 w-4" />
            عام
          </TabsTrigger>
          <TabsTrigger value="fees">
            <DollarSign className="me-2 h-4 w-4" />
            الرسوم
          </TabsTrigger>
          <TabsTrigger value="users">
            <Users className="me-2 h-4 w-4" />
            المستخدمون
          </TabsTrigger>
          <TabsTrigger value="gates">
            <DoorOpen className="me-2 h-4 w-4" />
            البوابات
          </TabsTrigger>
          <TabsTrigger value="shifts">
            <Clock className="me-2 h-4 w-4" />
            الورديات
          </TabsTrigger>
          <TabsTrigger value="zones">
            <Map className="me-2 h-4 w-4" />
            المناطق
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <GeneralSettings />
        </TabsContent>
        <TabsContent value="fees">
          <FeesSettings />
        </TabsContent>
        <TabsContent value="users">
          <UsersSettings />
        </TabsContent>
        <TabsContent value="gates">
          <GatesSettings />
        </TabsContent>
        <TabsContent value="shifts">
          <ShiftsSettings />
        </TabsContent>
        <TabsContent value="zones">
          <ZonesSettings />
        </TabsContent>
      </Tabs>
    </div>
  );
}
