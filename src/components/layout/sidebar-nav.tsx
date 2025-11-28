'use client';

import {
  SidebarMenu,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Receipt,
  CarFront,
  Users,
  BarChart3,
  Monitor,
  ArrowRightLeft,
  Settings,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { SidebarMenuButton } from '@/components/ui/sidebar';

const menuItems = [
  { href: '/', label: 'لوحة التحكم', icon: LayoutDashboard },
  { href: '/cashier', label: 'الكاشير', icon: Receipt },
  { href: '/operator', label: 'المشغل', icon: CarFront },
  { href: '/parkers', label: 'المشتركون', icon: Users },
  { href: '/transactions', label: 'المعاملات', icon: ArrowRightLeft },
  { href: '/reports', label: 'التقارير', icon: BarChart3 },
  { href: '/settings', label: 'الإعدادات', icon: Settings },
  { href: '/kiosk', label: 'الكشك', icon: Monitor },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {menuItems.map(item => (
        <SidebarMenuItem key={item.href}>
          <Link href={item.href} passHref>
            <SidebarMenuButton
              isActive={pathname === item.href}
              tooltip={item.label}
              className="font-headline"
            >
              <item.icon />
              <span>{item.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
