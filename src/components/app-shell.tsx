"use client";

import { usePathname } from "next/navigation";
import { AppSidebar, AppTopbar, MobileNav } from "./navigation";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname=usePathname(); const standalone=pathname==="/login"||pathname==="/register"; const focusMode=pathname.endsWith("/learn")||pathname.endsWith("/test");
  if (standalone) return <div className="min-h-dvh bg-slate-100">{children}</div>;
  if (focusMode) return <div className="h-dvh overflow-hidden bg-slate-100">{children}</div>;
  return <div className="flex h-dvh min-h-dvh overflow-hidden"><AppSidebar/><div className="flex min-w-0 flex-1 flex-col"><AppTopbar/><div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden pb-[calc(3.75rem+env(safe-area-inset-bottom))] lg:pb-0">{children}</div></div><MobileNav/></div>;
}
