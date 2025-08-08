import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SwanChain.ai",
  description: "Strong Money. Strong Future.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-black text-zinc-100">
      <body>{children}</body>
    </html>
  );
}
