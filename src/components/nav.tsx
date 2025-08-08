"use client";

import Link from "next/link";

const links = [
  { href: "#solution", label: "Solution" },
  { href: "#prices", label: "Prices" },
  { href: "#problem", label: "Problem" },
  { href: "#why", label: "Why Bitcoin" },
  { href: "#resources", label: "Resources" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-900/80 bg-black/60 backdrop-blur">
      <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="#top" className="font-semibold tracking-tight">
          SwanChain
        </Link>
        <nav className="flex items-center gap-1">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="px-3 py-1.5 rounded-md text-sm text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50 transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}


