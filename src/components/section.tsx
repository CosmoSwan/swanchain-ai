"use client";
import { ReactNode } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

export default function Section({
  id,
  title,
  children,
  alt = false,
}: {
  id?: string;
  title: string;
  children: ReactNode;
  /** alt=true gives a slightly lighter bg for contrast between sections */
  alt?: boolean;
}) {
  return (
    <section id={id} className={clsx(alt ? "bg-zinc-950" : "bg-black")}> 
      <motion.div
        className="max-w-4xl mx-auto px-6 py-20"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-5">
          {title}
        </h2>
        <div className="text-zinc-300 leading-relaxed text-base md:text-lg">
          {children}
        </div>
        <div className="mt-12 border-b border-zinc-800" />
      </motion.div>
    </section>
  );
}


