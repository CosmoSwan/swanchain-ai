"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero-bg min-h-[86vh] grid place-items-center text-center px-6">
      <div className="max-w-3xl mx-auto">
        <motion.h1
          className="text-5xl md:text-7xl font-semibold tracking-tight"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Strong Money. Strong Future.
        </motion.h1>

        <motion.p
          className="mt-5 text-zinc-300 text-base md:text-lg leading-relaxed"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          Bitcoin is the only money that cannot be printed, seized, or devalued.
          The sooner you understand that, the stronger your future becomes.
        </motion.p>

        <motion.div
          className="mt-10 text-sm text-zinc-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Scroll ↓
        </motion.div>
      </div>
    </section>
  );
}
export default function Hero() {
  return (
    <div className="min-h-[60vh] grid place-items-center text-center px-6">
      <div>
      <h1 className="text-4xl md:text-6xl font-semibold">Strong Money. Strong Future.</h1>
<p className="mt-4 text-zinc-300 max-w-xl mx-auto">
  Bitcoin is the only money that cannot be printed, seized, or devalued.
  The sooner you understand that, the stronger your future becomes.
</p>
        <div className="mt-8 text-sm text-zinc-400">Scroll ↓</div>
      </div>
    </div>
  );
}


