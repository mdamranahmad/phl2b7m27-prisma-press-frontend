"use client";

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useIsMobile } from "@/hooks/use-mobile";
import { Newspaper, Podcast, StickyNote, UserPen } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarMenuItems } from "../_config/sidebarMenuItems";
import { NavBarProps } from "@/lib/types";

// const navItems = [
//     {
//         label: "My Posts",
//         href: "/dashboard/my-posts",
//         icon: StickyNote,
//     },
//     {
//         label: "My Profile",
//         href: "/dashboard/my-profile",
//         icon: UserPen,
//     },
// ];

const roleMenuMap: Record<string, typeof sidebarMenuItems.USER> = {
    USER: sidebarMenuItems.USER,
    AUTHOR: sidebarMenuItems.AUTHOR,
    ADMIN: sidebarMenuItems.ADMIN,
};

export default function DashboardSidebar({ user }: NavBarProps) {
    const pathName = usePathname();

    const isMobile = useIsMobile();

    const role = user?.data?.profile?.role;

    const navItems = roleMenuMap[role] ?? sidebarMenuItems.USER ?? [];

    // const navItems = sidebarMenuItems.USER;

    return (
        <Sidebar
            collapsible={isMobile ? "offcanvas" : "none"}
            className="h-[(cacl(100svh-0rem)] border-r border-sidebar-border"
        >
            {/* <SidebarHeader>
                <div className="flex items-center gap-2 px-2 py-1 5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                        <Newspaper className="h-4 w-4" />
                    </div>
                    <div className="flex flex-col leading-tight">
                        <span className="text-xs text-sidebar-foreground/70">
                            Dashboard
                        </span>
                    </div>
                </div>
            </SidebarHeader> */}
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {navItems.map((item) => (
                                <SidebarMenuItem key={item.href}>
                                    <SidebarMenuButton
                                        isActive={pathName === item.href}
                                        render={
                                            <Link href={item.href}>
                                                <item.icon />
                                                <span>{item.label}</span>
                                            </Link>
                                        }
                                    ></SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    );
}
