import * as React from "react";
import { Plus , Banknote, Goal} from "lucide-react";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Calendars } from "@/components/calendars";
import { DatePicker } from "@/components/date-picker";
import { NavUser } from "@/components/nav-user";
import Link from "next/link";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar";

// This is sample data.

export async function AppSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = await prisma.users.findUnique({
    where: {
      id: session?.user.id,
    },
  });
  const data = {
    user: {
      name: user?.firstname || "Undefiened",
      email: user?.email || "Undefiened",
      avatar: "",
    },
  };

  return (
    <Sidebar {...props}>
      <SidebarHeader className="h-16 border-b border-sidebar-border">
        <NavUser user={data.user} />
      </SidebarHeader>
      <SidebarContent>
        <DatePicker />
        <SidebarSeparator className="mx-0" />
        <div className="p-2 flex flex-col gap-1">
          <Link
            href="/dashboard/create-recurring-transactions"
            className="flex items-center gap-2 p-2 text-sm rounded-md hover:bg-gray-100 active:bg-gray-200 transition-colors"
          >
            <Banknote />
            <span>New Rercurring Transaction</span>
          </Link>
          <Link
            href="/dashboard/create-saving-goal"
            className="flex items-center gap-2 p-2 text-sm rounded-md hover:bg-gray-100 active:bg-gray-200 transition-colors"
          >
            <Goal />
            <span>New Saving Goal</span>
          </Link>
        </div>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Link
                href="/dashboard/create-transaction"
                className="flex items-center gap-2"
              >
                <Plus />
                <span>New Transaction</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
