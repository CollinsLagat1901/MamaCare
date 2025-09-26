'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import {
  LayoutDashboard,
  MessageSquareText,
  HeartPulse,
  Map,
  Settings,
  LogOut,
  UserPlus,
  User,
  Bot,
} from 'lucide-react';

const menuItems = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    href: '/registration',
    label: 'Registration',
    icon: UserPlus,
  },
  {
    href: '/chatbot',
    label: 'MamaBot',
    icon: Bot,
  },
  {
    href: '/messages',
    label: 'Health Messages',
    icon: MessageSquareText,
  },
  {
    href: '/risk-assessment',
    label: 'Risk Assessment',
    icon: HeartPulse,
  },
  {
    href: '/map',
    label: 'Clinic Map',
    icon: Map,
  },
];

const bottomMenuItems = [
  {
    href: '/profile',
    label: 'Profile',
    icon: User,
  },
  {
    href: '/settings',
    label: 'Settings',
    icon: Settings,
  },
];

export function SidebarNavContent() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={{
                  children: item.label,
                }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          {bottomMenuItems.map((item) => (
             <SidebarMenuItem key={item.href}>
             <SidebarMenuButton
               asChild
               isActive={pathname.startsWith(item.href)}
               tooltip={{
                 children: item.label,
               }}
             >
               <Link href={item.href}>
                 <item.icon />
                 <span>{item.label}</span>
               </Link>
             </SidebarMenuButton>
           </SidebarMenuItem>
          ))}
           <SidebarMenuItem>
             <SidebarMenuButton asChild tooltip={{ children: "Logout" }}>
                <Link href="#">
                  <LogOut />
                  <span>Logout</span>
                </Link>
              </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}


export function SidebarNav() {
  return (
    <Sidebar className="border-r" variant="sidebar" collapsible="icon">
        <SidebarNavContent />
    </Sidebar>
  );
}
