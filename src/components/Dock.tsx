"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

export function Dock() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-4"
      aria-label="Main navigation"
    >
      <div className="panel flex items-center gap-1 px-4 py-2">
        <span className="font-mono text-[10px] text-text-muted mr-2 uppercase tracking-wider">
          nav
        </span>
        {navItems.map(({ href, label }) => {
          const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`
                relative px-4 py-2 font-mono text-sm uppercase tracking-wider
                transition-colors duration-150 focus-ring rounded
                ${isActive
                  ? "text-accent border border-accent/30 bg-accent-glow/30"
                  : "text-text-muted hover:text-text hover:border-surface-border"
                }
              `}
            >
              {label}
            </Link>
          );
        })}
        <span className="font-mono text-[10px] text-text-muted ml-2 uppercase tracking-wider opacity-60">
          ●
        </span>
      </div>
    </nav>
  );
}
