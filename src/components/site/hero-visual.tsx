"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Terminal, ShieldCheck, Layers, Cpu } from "lucide-react";

export function HeroVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-3xl bg-gradient-to-tr from-sky-500/20 via-cyan-400/10 to-transparent blur-2xl"
      />

      {/* Architectural System Frame */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#070e1a]/95 shadow-2xl backdrop-blur-xl"
      >
        {/* Top Window Bar */}
        <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-sky-500/80" />
          </div>
          <span className="font-mono text-[11px] tracking-wider text-slate-400">
            stone-couper.architecture
          </span>
          <span className="rounded bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] text-sky-300 border border-sky-500/20">
            PRODUCTION
          </span>
        </div>

        {/* Interactive Node Topology */}
        <div className="p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-800 bg-[#0b1526] p-4">
              <div className="flex items-center gap-2 text-sky-400">
                <Terminal className="h-4 w-4" />
                <span className="font-mono text-xs font-medium">Web &amp; Cloud</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Next.js App Router, Edge Middleware &amp; TypeScript Strict
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0b1526] p-4">
              <div className="flex items-center gap-2 text-cyan-300">
                <Layers className="h-4 w-4" />
                <span className="font-mono text-xs font-medium">Mobile Apps</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                iOS &amp; Android Native Deneyim, 60fps Akıcı Arayüz
              </p>
            </div>
          </div>

          {/* Code / Architecture Telemetry Block */}
          <div className="rounded-xl border border-slate-800/90 bg-[#04080f] p-4 font-mono text-xs">
            <div className="flex items-center justify-between text-slate-500 pb-2 border-b border-slate-800/70">
              <span>system.pipeline.ts</span>
              <span className="text-emerald-400">● verified</span>
            </div>
            <div className="mt-3 space-y-1.5 text-[11px] sm:text-xs leading-relaxed">
              <p className="text-slate-400">
                <span className="text-sky-400">export const</span>{" "}
                <span className="text-slate-100">productEngine</span> ={" "}
                <span className="text-slate-500">{"{"}</span>
              </p>
              <p className="pl-4 text-slate-300">
                architecture: <span className="text-cyan-300">&quot;modular-scalable&quot;</span>,
              </p>
              <p className="pl-4 text-slate-300">
                security: <span className="text-cyan-300">&quot;rls-zero-trust&quot;</span>,
              </p>
              <p className="pl-4 text-slate-300">
                delivery: <span className="text-cyan-300">&quot;web + ios + android&quot;</span>,
              </p>
              <p className="text-slate-500">{"};"}</p>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-sky-500/20 bg-sky-500/5 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-sky-400" />
              <span className="text-xs font-medium text-slate-200">
                Güvenlik &amp; Performans Odaklı Mimari
              </span>
            </div>
            <Cpu className="h-4 w-4 text-sky-400/70" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
