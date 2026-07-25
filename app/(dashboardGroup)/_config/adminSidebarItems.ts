import { FileText, LayoutDashboard } from "lucide-react";

export const ADMIN_SIDEBAR_ITEMS = [
    {
        label: "Admin Dasboard",
        href: "/admin-dashboard",
        icon: LayoutDashboard,
    },
    {
        label: "My Posts",
        href: "/admin-dashboard/my-posts",
        icon: FileText,
    },
];