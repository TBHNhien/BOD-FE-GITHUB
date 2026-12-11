"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tabs, TabsList, TabsTrigger } from "./AppTabs";

export interface SectionTabItem {
  href: string;
  label: string;
}

/**
 * Tab điều hướng giữa các trang con của cùng một mục menu (VD: Dự án | Lĩnh vực).
 * Mỗi tab là một route riêng nên trạng thái URL (lọc, trang) của từng màn được giữ độc lập.
 */
export const SectionTabs = ({ items }: { items: readonly SectionTabItem[] }) => {
  const pathname = usePathname();
  const active =
    [...items]
      .sort((a, b) => b.href.length - a.href.length)
      .find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`))?.href ??
    items[0]?.href;

  return (
    <div className="max-w-full overflow-x-auto pb-0.5">
      <Tabs value={active}>
        <TabsList className="w-max flex-nowrap">
          {items.map((item) => (
            <TabsTrigger
              key={item.href}
              value={item.href}
              asChild
              className="px-3.5 whitespace-nowrap"
            >
              <Link href={item.href}>{item.label}</Link>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  );
};
