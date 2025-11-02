import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarRail,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/header';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { LogOut, Settings } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Sidebar side="right" collapsible="icon">
        <SidebarRail />
        <SidebarHeader>
          <div className="flex h-14 items-center px-4 lg:h-[60px] lg:px-6">
            <div className="flex items-center gap-2 font-semibold">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6 text-primary"
              >
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C20.7 7.6 16.3 4 11 4 6.8 4 3.7 6.5 2.5 10.4c-.8.2-1.5 1-1.5 1.9v3c0 .6.4 1 1 1h2" />
                <path d="M12 10v6" />
                <path d="M5 17v-5c0-.6.4-1 1-1h1" />
                <path d="M17 17v-5c0-.6.4-1 1-1h1" />
              </svg>
              <span className="font-headline">ParkPay</span>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarNav />
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
            <Button variant="ghost" className="w-full justify-start gap-2">
                <Settings className="h-4 w-4" />
                <span className="group-data-[collapsible=icon]:hidden">الإعدادات</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-2">
                <LogOut className="h-4 w-4" />
                <span className="group-data-[collapsible=icon]:hidden">تسجيل الخروج</span>
            </Button>
        </SidebarFooter>
      </Sidebar>
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:ps-14">
        <main className="flex flex-1 flex-col gap-4 bg-background sm:gap-8">
          <Header />
          <div className="p-4 sm:px-6 sm:py-0">{children}</div>
        </main>
      </div>
    </div>
  );
}
