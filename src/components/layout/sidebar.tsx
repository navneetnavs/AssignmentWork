"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    CheckSquare,
    Users,
    UserPlus,
    Briefcase,
    Clock,
    Building2,
    BarChart3,
    GraduationCap,
    DollarSign,
    CalendarDays,
    CheckCircle2,
    Receipt,
    FileWarning, // For Employee Complaints
    LogOut,
    Settings,
    ShieldCheck,
} from "lucide-react";

const NAV_ITEMS = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Approval Center", href: "/approvals", icon: CheckSquare },
    { label: "User & Access", href: "/access", icon: ShieldCheck }, // Best guess icon
    { label: "Recruitment", href: "/recruitment", icon: Briefcase },
    { label: "Employee", href: "/employees", icon: Users },
    { label: "Attendance", href: "/attendance", icon: Clock },
    { label: "Organization", href: "/organization", icon: Building2 }, // Active
    { label: "Performance", href: "/performance", icon: BarChart3 },
    { label: "Training", href: "/training", icon: GraduationCap },
    { label: "Payroll", href: "/payroll", icon: DollarSign },
    { label: "Leave", href: "/leave", icon: CalendarDays },
    { label: "Task", href: "/tasks", icon: CheckCircle2 },
    { label: "Expense Claims", href: "/expenses", icon: Receipt },
    { label: "Employee Complaints", href: "/complaints", icon: FileWarning },
    { label: "Exit Management", href: "/exit", icon: LogOut }, // Best guess
    { label: "Company Policy", href: "/policies", icon: Settings }, // Best guess
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col fixed left-0 top-0 bottom-0 z-10">
            <div className="h-16 flex items-center px-6 border-b border-gray-100">
                <div className="flex items-center gap-2 text-blue-600">
                    <Building2 className="w-6 h-6" />
                    <span className="font-bold text-xl">HR Portal</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto py-4">
                <nav className="space-y-1 px-3">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname.startsWith(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-blue-50 text-blue-600"
                                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                )}
                            >
                                <item.icon className={cn("w-5 h-5", isActive ? "text-blue-600" : "text-gray-500")} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* User Footer Profile */}
            <div className="p-4 border-t border-gray-100">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                        JD
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">Employee User</p>
                        <p className="text-xs text-gray-500 truncate">Employee</p>
                    </div>
                    <LogOut className="w-4 h-4 text-gray-400 cursor-pointer hover:text-red-500" />
                </div>
            </div>
        </aside>
    );
}
