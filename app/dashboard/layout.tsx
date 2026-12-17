"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Building2,
  LayoutDashboard,
  Headphones,
  Gamepad2,
  Clock,
  Users,
  Settings,
  LogOut,
  Sparkles,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/office", label: "Virtual Office", icon: Building2 },
  { href: "/dashboard/meditation", label: "Meditation", icon: Headphones },
  { href: "/dashboard/gaming", label: "Gaming", icon: Gamepad2 },
  { href: "/dashboard/working", label: "Working Center", icon: Clock },
  { href: "/dashboard/seminars", label: "Seminars", icon: Users },
];

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-56 flex-none bg-space-800/50 border-r border-space-700 flex flex-col">
        {/* Logo */}
        <div className="p-3 md:p-6 border-b border-space-700">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cosmic-teal to-cosmic-purple flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-lg font-bold font-outfit">Tolti Labs</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav aria-label="Workspace" className="flex overflow-x-auto p-2 gap-1 md:flex-col md:flex-1 md:p-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href + "/"));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex whitespace-nowrap items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200",
                  isActive
                    ? "bg-cosmic-teal/20 text-cosmic-teal"
                    : "text-space-300 hover:bg-space-700 hover:text-white"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="flex md:flex-col px-2 md:p-4 border-t border-space-700">
          <Link
            href="/dashboard/settings"
            className="flex whitespace-nowrap items-center gap-2 px-3 py-2 rounded-xl text-space-300 hover:bg-space-700 hover:text-white transition-all duration-200"
          >
            <Settings className="w-5 h-5" />
            <span className="font-medium">Settings</span>
          </Link>
          <Link
            href="/"
            className="flex whitespace-nowrap items-center gap-2 px-3 py-2 rounded-xl text-space-300 hover:bg-space-700 hover:text-white transition-all duration-200"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Exit demo</span>
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0">
        <p className="border-b border-space-700 bg-space-800/50 px-4 py-3 text-sm text-space-300">
          Local demo · Sample team, activity and events. No live calls, accounts or notifications.
        </p>
        {/* Page content */}
        <div className="p-3 md:p-6">{children}</div>
      </main>
    </div>
  );
}
