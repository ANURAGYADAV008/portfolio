"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/data/site";

const pages = [
  { id: "home", label: "home", href: "/" },
  { id: "blog", label: "blog", href: "/blog" },
  { id: "books", label: "books", href: "/books" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-[704px] items-center justify-between px-4 sm:px-8">
        <a
          href={isHome ? "#top" : "/"}
          className="text-[13px] tracking-[0.04em] text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label={`${site.name} — back to top`}
        >
          <span className="text-accent">{"//"}</span> {site.monogram}
        </a>

        <div className="flex items-center gap-3 sm:gap-4">
          <nav aria-label="Pages" className="flex items-center gap-2.5 sm:gap-3">
            {pages.map((page) => {
              const active = page.href === pathname;

              return (
                <Link
                  key={page.id}
                  href={page.href}
                  aria-current={active ? "page" : undefined}
                  className={`group text-[12px] tracking-[0.02em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`transition-colors ${
                      active ? "text-accent" : "text-muted/40 group-hover:text-accent"
                    }`}
                  >
                    [
                  </span>
                  {page.label}
                  <span
                    aria-hidden="true"
                    className={`transition-colors ${
                      active ? "text-accent" : "text-muted/40 group-hover:text-accent"
                    }`}
                  >
                    ]
                  </span>
                </Link>
              );
            })}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
