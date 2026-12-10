"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const SECTOR_QUESTIONS = [
  { highlight: "Kafe sahibi", suffix: "misiniz?" },
  { highlight: "Dershane sahibi", suffix: "misiniz?" },
  { highlight: "Avukat", suffix: "mısınız?" },
  { highlight: "Diş hekimi", suffix: "misiniz?" },
  { highlight: "Kuaför salonu", suffix: "mu işletiyorsunuz?" },
  { highlight: "Giyim mağazası", suffix: "sahibi misiniz?" },
  { highlight: "Mobilya mağazanız", suffix: "mı var?" },
  { highlight: "Güzellik salonu", suffix: "mu yönetiyorsunuz?" },
  { highlight: "Emlak ofisiniz", suffix: "mi var?" },
  { highlight: "Teknik servis", suffix: "mi işletiyorsunuz?" },
  { highlight: "Restoran sahibi", suffix: "misiniz?" },
  { highlight: "Beyaz eşya bayisi", suffix: "misiniz?" },
];

interface HeroPhrase {
  line1: string;
  line2: string;
  visual: "phone" | "monitor" | "stock" | "ai" | "custom";
}

const HERO_PHRASES: HeroPhrase[] = [
  { line1: "MOBİL", line2: "UYGULAMALAR", visual: "phone" },
  { line1: "MODERN", line2: "WEB SİTELERİ", visual: "monitor" },
  { line1: "STOK TAKİP", line2: "YAZILIMLARI", visual: "stock" },
  { line1: "YAPAY ZEKA", line2: "PROJELERİ", visual: "ai" },
  { line1: "ÖZEL YAZILIM", line2: "ÇÖZÜMLERİ", visual: "custom" },
];

function PhraseVisual({ type }: { type: HeroPhrase["visual"] }) {
  if (type === "phone") {
    return (
      <div className="relative">
        <div className="absolute -left-[2px] top-6 h-3 w-[2px] rounded-l bg-[#5c606a]" />
        <div className="absolute -left-[2px] top-11 h-3 w-[2px] rounded-l bg-[#5c606a]" />
        <div className="absolute -right-[2px] top-8 h-5 w-[2px] rounded-r bg-[#5c606a]" />
        <div className="w-20 sm:w-24 rounded-[22px] bg-gradient-to-b from-[#8b909b] via-[#4b4f58] to-[#2c2f36] p-[2px] shadow-[0_24px_45px_-10px_rgba(5,25,45,0.45)]">
          <div className="relative rounded-[20px] bg-[#060709] p-[4px]">
            <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[16px] bg-gradient-to-b from-[#F4F3EF] to-white p-2 flex flex-col justify-between">
              <div className="mx-auto h-2 w-8 rounded-full bg-[#050608] flex items-center justify-end pr-1">
                <span className="h-1 w-1 rounded-full bg-sky-400/70" />
              </div>
              <div className="space-y-1.5 my-auto">
                <div className="h-6 rounded-lg bg-[#05192D] p-1.5 flex items-center justify-between">
                  <span className="h-1.5 w-6 rounded bg-white/80" />
                  <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
                </div>
                <div className="grid grid-cols-2 gap-1">
                  <div className="h-7 rounded-md bg-[#ECEAE4] border border-black/5" />
                  <div className="h-7 rounded-md bg-sky-50 border border-sky-200" />
                </div>
                <div className="h-5 rounded-md bg-white border border-black/10" />
              </div>
              <div className="mx-auto h-[2px] w-7 rounded-full bg-neutral-900/35" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/25" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "monitor") {
    return (
      <div className="flex flex-col items-center">
        <div className="w-32 sm:w-40 rounded-[14px] bg-gradient-to-b from-[#d8dce3] via-[#b8bec9] to-[#949aa6] p-[1.5px] shadow-[0_24px_48px_-12px_rgba(5,25,45,0.38)]">
          <div className="rounded-[12.5px] bg-[#090a0d] p-1.5 pt-2">
            <div className="mb-1 flex justify-center">
              <span className="h-1 w-1 rounded-full bg-sky-400/70" />
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-gradient-to-br from-[#F4F3EF] via-white to-[#ECEAE4] p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-black/10 pb-1">
                <span className="h-1.5 w-8 rounded bg-[#05192D]" />
                <span className="h-1.5 w-4 rounded-full bg-[#0284C7]" />
              </div>
              <div className="grid grid-cols-3 gap-1.5 my-auto">
                <div className="col-span-2 h-7 rounded bg-white border border-black/8 p-1">
                  <div className="h-1 w-8 rounded bg-[#05192D]/70" />
                  <div className="mt-1 h-1 w-10 rounded bg-neutral-300" />
                </div>
                <div className="h-7 rounded bg-[#05192D] p-1 flex items-end">
                  <div className="h-2 w-full rounded-sm bg-sky-400/70" />
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/25" />
            </div>
          </div>
        </div>
        <div className="h-3.5 w-6 bg-gradient-to-r from-[#8d939e] via-[#e6e8ec] to-[#8d939e]" />
        <div className="h-1.5 w-16 rounded-full bg-gradient-to-b from-[#e4e7ec] to-[#989ea9] shadow-md" />
      </div>
    );
  }

  if (type === "stock") {
    return (
      <div className="w-28 sm:w-32 rounded-[18px] bg-gradient-to-b from-[#9ea4af] via-[#5c626d] to-[#343840] p-[2px] shadow-[0_24px_45px_-12px_rgba(5,25,45,0.4)]">
        <div className="rounded-[16px] bg-[#0a0c10] p-2">
          <div className="relative rounded-[10px] bg-gradient-to-b from-[#111827] to-[#05192D] p-2.5 text-white border border-white/10">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] tracking-wider text-sky-400">STOK</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
            <div className="mt-2.5 flex items-end gap-1.5 h-10">
              <div className="w-1/4 h-5 rounded-t bg-sky-500/40" />
              <div className="w-1/4 h-8 rounded-t bg-sky-500/70" />
              <div className="w-1/4 h-6 rounded-t bg-sky-500/50" />
              <div className="w-1/4 h-10 rounded-t bg-sky-400" />
            </div>
            <div className="mt-2 h-1 w-full rounded bg-white/15" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent to-white/10 rounded-[10px]" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "ai") {
    return (
      <div className="relative flex items-center justify-center p-2">
        {/* Metallic Processor Pins */}
        <div className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-2xl bg-gradient-to-b from-[#d8dce3] via-[#8f96a2] to-[#525866] p-[2px] shadow-[0_24px_48px_-12px_rgba(5,25,45,0.45)]">
          <div className="relative flex h-full w-full items-center justify-center rounded-[14px] bg-gradient-to-br from-[#141923] via-[#070b12] to-[#05192D] p-3">
            {/* Inner Silicon Die */}
            <div className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-xl border border-sky-400/35 bg-gradient-to-tr from-[#05192D] via-[#0c2e4e] to-[#0284C7]/40 shadow-[inset_0_0_16px_rgba(56,189,248,0.28)]">
              <span className="font-mono text-xs font-bold tracking-widest text-sky-300">
                AI
              </span>
            </div>
            {/* Corner Precision Bolts */}
            <span className="absolute top-2 left-2 h-1 w-1 rounded-full bg-white/30" />
            <span className="absolute top-2 right-2 h-1 w-1 rounded-full bg-white/30" />
            <span className="absolute bottom-2 left-2 h-1 w-1 rounded-full bg-white/30" />
            <span className="absolute bottom-2 right-2 h-1 w-1 rounded-full bg-white/30" />
            <div className="pointer-events-none absolute inset-0 rounded-[14px] bg-gradient-to-tr from-transparent via-white/[0.03] to-white/15" />
          </div>
        </div>
      </div>
    );
  }

  // Custom Software: Matte-black Laptop Workstation
  return (
    <div className="flex flex-col items-center">
      <div className="w-32 sm:w-36 rounded-t-xl bg-gradient-to-b from-[#71757e] to-[#343840] p-[1.5px] shadow-[0_20px_40px_-10px_rgba(5,25,45,0.4)]">
        <div className="rounded-t-[10px] bg-[#08090c] p-1.5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#05192D] p-2 font-mono text-[7px] leading-relaxed text-sky-300">
            <p className="text-white/60">{"// core.engine"}</p>
            <p>{"export const build = () => {"}</p>
            <p className="pl-2 text-emerald-300">{"return scalableApp;"}</p>
            <p>{"}"}</p>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent to-white/12" />
          </div>
        </div>
      </div>
      <div className="h-1.5 w-36 sm:w-42 rounded-b-lg bg-gradient-to-b from-[#d1d5db] to-[#9ca3af] shadow-md" />
    </div>
  );
}

interface PendulumHeroProps {
  badge?: string;
  subtitle?: string;
  primaryCta?: string;
  secondaryCta?: string;
}

export function PendulumHero({
  badge = "Dijital Ürün & Yazılım Mühendisliği",
  subtitle = "Kendi yazılım ürünlerimiz, mobil uygulamalar ve modern web çözümleri.",
  primaryCta = "Mesaj Bırakın",
  secondaryCta = "Ürünleri İncele",
}: PendulumHeroProps) {
  const containerRef = React.useRef<HTMLElement>(null);
  const textStageRef = React.useRef<HTMLDivElement>(null);
  const pivotAnchorRef = React.useRef<HTMLDivElement>(null);
  const bottomBarRef = React.useRef<HTMLDivElement>(null);
  const tagRef = React.useRef<HTMLDivElement>(null);
  const [phraseIndex, setPhraseIndex] = React.useState(0);
  const [questionIndex, setQuestionIndex] = React.useState(0);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      setQuestionIndex((prev) => (prev + 1) % SECTOR_QUESTIONS.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  React.useEffect(() => {
    const el = containerRef.current;
    const textEl = textStageRef.current;
    const pivotEl = pivotAnchorRef.current;
    if (!el || !textEl || !pivotEl) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      el.style.setProperty("--pendulum-deg", "0deg");
      el.style.setProperty("--top-split", "50%");
      el.style.setProperty("--bottom-split", "50%");
      return;
    }

    let geom = {
      textW: 1,
      px: 0,
      distTop: 200,
      distBottom: 400,
      maxAngle: 1.0,
    };

    const measure = () => {
      const tRect = textEl.getBoundingClientRect();
      const pRect = pivotEl.getBoundingClientRect();
      const textW = Math.max(tRect.width, 1);
      const textH = Math.max(tRect.height, 1);
      const px = pRect.left + pRect.width / 2 - tRect.left;
      const py = pRect.top - tRect.top;
      const distTop = Math.max(-py, 120);
      const distBottom = distTop + textH;
      const halfReach = textW * 0.5 + 40;
      const maxAngle = Math.min(Math.max(Math.atan(halfReach / distTop), 0.78), 1.2);
      geom = { textW, px, distTop, distBottom, maxAngle };
      // Keep the hanging tag cleanly above the bottom rotating question on all screen heights
      const idealLen = distBottom - textH * 0.22;
      const bRect = bottomBarRef.current?.getBoundingClientRect();
      const tagH = tagRef.current?.offsetHeight ?? 140;
      const maxSafeLen = bRect
        ? bRect.top - pRect.top - tagH - 36
        : idealLen;
      const stringLen = Math.round(Math.max(150, Math.min(idealLen, maxSafeLen)));
      el.style.setProperty("--string-len", `${stringLen}px`);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(textEl);

    const omega = 1.25;
    let phase = 0;
    let lastTime = performance.now();
    let rafId = 0;
    let swappedOnRight = false;
    let isVisible = true;

    const tick = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.04);
      lastTime = now;

      phase += omega * dt;
      const cosVal = Math.cos(phase);
      const angle = geom.maxAngle * cosVal;
      const deg = (angle * 180) / Math.PI;

      if (cosVal < -0.94 && !swappedOnRight) {
        swappedOnRight = true;
        setPhraseIndex((prev) => (prev + 1) % HERO_PHRASES.length);
      } else if (cosVal > -0.5) {
        swappedOnRight = false;
      }

      const slopeX = -Math.tan(angle);
      const xTop = geom.px + slopeX * geom.distTop;
      const xBottom = geom.px + slopeX * geom.distBottom;

      const topPct = (xTop / geom.textW) * 100;
      const bottomPct = (xBottom / geom.textW) * 100;

      el.style.setProperty("--pendulum-deg", `${deg.toFixed(3)}deg`);
      el.style.setProperty("--top-split", `${topPct.toFixed(2)}%`);
      el.style.setProperty("--bottom-split", `${bottomPct.toFixed(2)}%`);

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId || !isVisible || document.hidden) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    io.observe(el);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    startLoop();
    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const currentPhrase = HERO_PHRASES[phraseIndex] ?? HERO_PHRASES[0];

  return (
    <section
      ref={containerRef}
      style={
        {
          "--pendulum-deg": "0deg",
          "--top-split": "50%",
          "--bottom-split": "50%",
          "--string-len": "50vh",
        } as React.CSSProperties
      }
      className="relative min-h-[100svh] w-full overflow-hidden bg-transparent text-neutral-950 select-none flex flex-col justify-between pt-14 pb-28 sm:pt-16 sm:pb-32 lg:pt-20 lg:pb-10"
    >
      {/* Subtle studio radial highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.85),transparent_65%)]"
      />

      {/* CENTERED OVERLAPPING LOGO & TYPOGRAPHY STAGE */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4 sm:px-6 lg:px-8 pt-8 pb-2 sm:pt-12 sm:pb-4 lg:pt-24 lg:pb-8">
        <div
          ref={textStageRef}
          className="relative w-full max-w-6xl py-6 flex items-center justify-center"
        >
          {/* LEFT-SIDE LAYER: Oversized STONE COUPER Logo */}
          <div
            className="w-full flex items-center justify-center will-change-[clip-path]"
            style={{
              clipPath:
                "polygon(-30% 0%, var(--top-split) 0%, var(--bottom-split) 100%, -30% 100%)",
            }}
          >
            <img
              src="/logo/stone-couper-logo.png"
              alt="STONE COUPER"
              className="w-[clamp(250px,84vw,1120px)] h-auto object-contain select-none"
            />
          </div>

          {/* RIGHT-SIDE LAYER: Space Grotesk Display Typography + Realistic 3D Device */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center py-6 will-change-[clip-path]"
            style={{
              clipPath:
                "polygon(var(--top-split) 0%, 130% 0%, 130% 100%, var(--bottom-split) 100%)",
            }}
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10 px-2">
              <h1 className="font-[family-name:var(--font-display)] text-center sm:text-left text-[clamp(1.65rem,6.2vw,5.6rem)] font-bold uppercase leading-[1.06] tracking-[-0.015em] text-[#05192D]">
                {currentPhrase.line1}
                <br />
                {currentPhrase.line2}
              </h1>
              <div className="shrink-0 scale-[0.82] sm:scale-100">
                <PhraseVisual type={currentPhrase.visual} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Non-rotated Pivot Anchor for exact geometry */}
      <div
        ref={pivotAnchorRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 h-0 w-0"
      />

      {/* LONG SWINGING PENDULUM */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 z-20 origin-top will-change-transform"
        style={{
          transform: "translateX(-50%) rotate(var(--pendulum-deg))",
        }}
      >
        <div className="flex flex-col items-center">
          <div className="h-2 w-2 rounded-full bg-neutral-900 shadow-sm" />
          <div
            className="w-[1.5px] bg-neutral-950/90"
            style={{ height: "var(--string-len, 50vh)" }}
          />

          {/* Matte-Black 3D Tag with exact STONE COUPER logo */}
          <div ref={tagRef} className="relative -mt-1 flex flex-col items-center">
            <div className="h-3 w-3 rounded-full border-2 border-neutral-800 bg-neutral-950 shadow-inner" />

            <div className="relative -mt-1 flex h-22 w-18 sm:h-32 sm:w-28 md:h-36 md:w-32 flex-col items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-b from-[#1a1d23] via-[#0d0f13] to-[#050608] p-2.5 sm:p-4 shadow-[0_24px_50px_-10px_rgba(5,25,45,0.45),0_10px_20px_-6px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.18)]">
              <div className="absolute top-2.5 h-1.5 w-1.5 rounded-full bg-[#F4F3EF] ring-1 ring-white/25" />
              <img
                src="/logo/stone-couper-logo-white.png"
                alt="STONE COUPER"
                className="w-full h-auto object-contain select-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM ROTATING MAGNETIC SECTOR QUESTION */}
      <div
        ref={bottomBarRef}
        className="relative z-30 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8"
      >
        <Link
          href="/services"
          aria-label="Size özel sistemi keşfedin"
          className="group flex flex-col items-center gap-2.5"
        >
          <div className="relative min-h-[3.5rem] sm:min-h-[3.75rem] lg:min-h-[4rem] overflow-hidden flex items-center justify-center px-2">
            <AnimatePresence mode="wait">
              <motion.span
                key={questionIndex}
                initial={{ y: "85%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-85%", opacity: 0 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block font-[family-name:var(--font-display)] text-[22px] font-semibold leading-tight tracking-[-0.03em] text-[#05192D] sm:text-3xl md:text-4xl lg:text-[42px]"
              >
                <span className="text-[#0284C7]">
                  {SECTOR_QUESTIONS[questionIndex].highlight}
                </span>{" "}
                {SECTOR_QUESTIONS[questionIndex].suffix}
              </motion.span>
            </AnimatePresence>
          </div>

          <span className="inline-flex items-center gap-1.5 border-b border-[#05192D]/20 pb-0.5 text-xs font-medium tracking-wide text-[#05192D]/60 transition-colors duration-300 group-hover:border-[#05192D] group-hover:text-[#05192D] sm:text-sm">
            Size özel sistemi keşfedin
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </Link>
      </div>
    </section>
  );
}
