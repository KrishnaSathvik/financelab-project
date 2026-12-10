"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/brand/brand-mark";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { SITE_NAME } from "@/lib/site";

const navItems = [
  { href: "/guides", label: "Guides" },
  { href: "/how-it-works", label: "How it works" },
] as const;

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card">
      <div className="header-inner flex h-[76px] items-center gap-3 sm:gap-7 lg:h-[84px] lg:gap-9">
        <Link href="/" aria-label={`${SITE_NAME} home`} className="flex shrink-0 items-center gap-2.5 text-[17px] font-semibold text-foreground sm:gap-3 sm:text-lg lg:text-[20px]">
          <BrandMark className="h-9 w-9 sm:h-10 sm:w-10 lg:h-11 lg:w-11" />
          <span className="hidden min-[400px]:inline">{SITE_NAME}</span>
        </Link>

        <nav aria-label="Main" className="ml-auto flex h-full items-center gap-4 text-[15px] text-muted sm:gap-6 sm:text-base md:ml-0 lg:gap-8">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-full items-center whitespace-nowrap hover:text-foreground ${active ? "font-medium text-foreground" : ""}`}
              >
                {item.label}
                {active ? <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-foreground" /> : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center md:ml-auto">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
