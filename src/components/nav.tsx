"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const links = [
  { href: "/", label: "Home" },
  { href: "/resources", label: "Resources" },
  { href: "/prices", label: "Prices" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-900/80 bg-black/60 backdrop-blur">
      <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight">
          SwanChain
        </Link>
        <nav className="flex items-center gap-1">
          {links.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={clsx(
                  "px-3 py-1.5 rounded-md text-sm transition-colors",
                  isActive ? "bg-zinc-900 text-white" : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50"
                )}
              >
                {label}
              </Link>
            );
          })}
          <a
            href="mailto:hello@swanchain.ai"
            className="ml-2 px-3 py-1.5 rounded-md text-sm border border-zinc-700 hover:border-zinc-500"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}


