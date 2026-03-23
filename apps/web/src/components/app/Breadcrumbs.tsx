"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";

// Hilfsfunktion: erstes Zeichen groß, Rest klein
function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function DashboardBreadcrumbs() {
  const pathname = usePathname();
  const segments = pathname?.split("/").filter(Boolean) || [];

  return (
    <Breadcrumb className="min-w-0 flex-1">
      <BreadcrumbList className="min-w-0 flex-nowrap items-center overflow-x-auto whitespace-nowrap text-gray-600">

        {/* Dynamische Segmente */}
        {segments.map((segment, index) => {
          const path = "/" + segments.slice(0, index + 1).join("/");
          const isLast = index === segments.length - 1;
          const label = capitalize(decodeURIComponent(segment.replace(/-/g, " ")));

          return (
            <BreadcrumbItem key={path} className="flex items-center">
              {isLast ? (
                <BreadcrumbPage className="font-medium">{label}</BreadcrumbPage>
              ) : (
                <>
                  <Link href={path}>
                    <BreadcrumbPage>{label}</BreadcrumbPage>
                  </Link>
                  <span className="mx-1">/</span>
                </>
              )}
            </BreadcrumbItem>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
