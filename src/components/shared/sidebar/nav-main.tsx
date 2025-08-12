"use client";

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: LucideIcon;
    isActive?: boolean;
    items?: {
      title: string;
      icon?: LucideIcon;
      url: string;
    }[];
  }[];
}) {
  const pathname = usePathname();
  console.log(pathname);
  const sidebarContext = useSidebar();
  console.log(sidebarContext);

  return (
    <SidebarGroup
      className={`${sidebarContext.state === "collapsed" ? "px-1.5" : "px-10"}`}
    >
      <SidebarMenu>
        {items?.map((item) => {
          //   const isActive = item.isActive || pathname === item.url;
          console.log(item.url);
          // If no sub-items, render as a simple link
          return (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild tooltip={item.title}>
                <Link
                  href={item.url}
                  className={`py-5 ${
                    pathname === item.url
                      ? "bg-primary/20 text-primary hover:bg-primary/30 transition-colors duration-300 hover:text-primary font-semibold"
                      : "bg-transparent text-gray-500 hover:bg-primary/90 hover:text-white"
                  }`}
                >
                  {item.icon && <item.icon className="mr-2 h-5 w-5" />}
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
