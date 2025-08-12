"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  CalendarDays,
  CircleDollarSign,
  Flag,
  LayoutDashboard,
  Settings,
  User,
  UsersRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { NavMain } from "./nav-main";
import { NavUser } from "./nav-user";

const data = {
  admin: {
    navMain: [
      {
        title: "Dashboard",
        url: "/",
        icon: LayoutDashboard,
      },
      {
        title: "Users",
        url: "users",
        icon: UsersRound,
      },
      {
        title: "Events",
        url: "events",
        icon: CalendarDays,
      },
      {
        title: "Reports",
        url: "reports",
        icon: Flag,
      },
      {
        title: "Revenue",
        url: "revenue",
        icon: CircleDollarSign,
      },
      {
        title: "Settings",
        url: "settings",
        icon: Settings,
      },
      {
        title: "Profile",
        url: "profile",
        icon: User,
      },
    ],
  },
};

// add roles based on your requirements
interface AppSidebarProps {
  role: string;
}

export default function AppSidebar({ role, ...props }: AppSidebarProps) {
  const sidebarData = data[role?.toLowerCase() as keyof typeof data];

  return (
    <Sidebar
      collapsible="icon"
      className="w-64 bg-white border-r border-blue-200"
      {...props}
    >
      <SidebarHeader>
        <Link
          href={"/"}
          className="flex items-center w-full max-h-40 justify-center"
        >
          <Image
            src={"/logo.png"}
            alt="Logo"
            width={300}
            height={300}
            className="size-auto p-6"
          />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={sidebarData?.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
