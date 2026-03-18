import type { Metadata } from "next";

import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

import { DashboardBreadcrumbs } from "@/components/app/Breadcrumbs";


export const metadata: Metadata = {
  title: "Dashboard — Budgetly",
  description: "Overview of your account, balances, and recent activity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
  <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
        <DashboardBreadcrumbs />
        </header>
        <div className="pt-10 pl-20 pr-20">
            {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
    );
}