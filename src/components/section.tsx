import { ReactNode } from "react";

export default function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="max-w-3xl mx-auto px-6 py-16">
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">{title}</h2>
      <div className="text-zinc-300 leading-relaxed">{children}</div>
      <div className="mt-10 border-b border-zinc-800" />
    </section>
  );
}


