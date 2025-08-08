import "./globals.css";
import type { Metadata } from "next";
import Nav from "@/components/nav";

export const metadata: Metadata = {
  title: "SwanChain.ai",
  description: "Strong Money. Strong Future.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-black text-zinc-100">
      <body className="antialiased">
        <Nav />
        {children}
      </body>
    </html>
  );
}
