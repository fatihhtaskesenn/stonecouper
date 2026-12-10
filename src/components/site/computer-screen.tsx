"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

const DEFAULT_PC_IMAGE = "/images/showcase/aspc.webp";
const DEFAULT_PHONE_IMAGE = "/images/showcase/astel.webp";

function usePingPongScroll() {
  const screenRef = React.useRef<HTMLDivElement>(null);
  const imgRef = React.useRef<HTMLImageElement>(null);

  React.useEffect(() => {
    const screenEl = screenRef.current;
    const imgEl = imgRef.current;
    if (!screenEl || !imgEl) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      imgEl.style.transform = "translate3d(0, 0, 0)";
      return;
    }

    const PAUSE_TOP_SEC = 3.0;
    const SCROLL_DOWN_SEC = 9.0;
    const PAUSE_BOTTOM_SEC = 0.8;
    const SCROLL_UP_SEC = 9.0;
    const TOTAL_CYCLE_SEC =
      PAUSE_TOP_SEC + SCROLL_DOWN_SEC + PAUSE_BOTTOM_SEC + SCROLL_UP_SEC;

    const easeInOut = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t);

    let maxScroll = Math.max(imgEl.offsetHeight - screenEl.clientHeight, 0);
    const updateBounds = () => {
      maxScroll = Math.max(imgEl.offsetHeight - screenEl.clientHeight, 0);
    };
    const ro = new ResizeObserver(updateBounds);
    ro.observe(screenEl);
    ro.observe(imgEl);

    let rafId = 0;
    let isVisible = false;

    const tick = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      const cyclePos = (now / 1000) % TOTAL_CYCLE_SEC;

      let ratio = 0;
      if (cyclePos < PAUSE_TOP_SEC) {
        ratio = 0;
      } else if (cyclePos < PAUSE_TOP_SEC + SCROLL_DOWN_SEC) {
        const t = (cyclePos - PAUSE_TOP_SEC) / SCROLL_DOWN_SEC;
        ratio = easeInOut(t);
      } else if (cyclePos < PAUSE_TOP_SEC + SCROLL_DOWN_SEC + PAUSE_BOTTOM_SEC) {
        ratio = 1;
      } else {
        const t =
          (cyclePos - PAUSE_TOP_SEC - SCROLL_DOWN_SEC - PAUSE_BOTTOM_SEC) /
          SCROLL_UP_SEC;
        ratio = 1 - easeInOut(t);
      }

      const scrollY = maxScroll * ratio;
      imgEl.style.transform = `translate3d(0, -${scrollY.toFixed(2)}px, 0)`;

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId || !isVisible || document.hidden) return;
      updateBounds();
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
      { threshold: 0.05 }
    );
    io.observe(screenEl);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return { screenRef, imgRef };
}

interface ComputerScreenProps {
  imageUrl?: string | null;
  title?: string;
  subtitle?: string;
  size?: "sm" | "lg";
  className?: string;
}

export function ComputerScreen({
  imageUrl,
  title = "STONE COUPER",
  subtitle = "Web Görünümü",
  size = "sm",
  className,
}: ComputerScreenProps) {
  const isLarge = size === "lg";
  const src = imageUrl || DEFAULT_PC_IMAGE;
  const { screenRef, imgRef } = usePingPongScroll();

  return (
    <div className={cn("flex flex-col items-center w-full", className)}>
      {/* Outer Anodized Aluminum Chassis */}
      <div
        className={cn(
          "w-full bg-gradient-to-b from-[#d8dce3] via-[#b8bec9] to-[#949aa6] p-[2px] shadow-[0_32px_70px_-18px_rgba(5,25,45,0.38),0_12px_28px_-10px_rgba(0,0,0,0.22)]",
          isLarge ? "rounded-[22px]" : "rounded-[16px]"
        )}
      >
        {/* Matte-Black Glass Bezel */}
        <div
          className={cn(
            "relative w-full bg-[#090a0d] shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]",
            isLarge ? "rounded-[20px] p-2.5 sm:p-3.5 pt-3 sm:pt-4" : "rounded-[14px] p-2 pt-2.5"
          )}
        >
          {/* Realistic Top Webcam Lens */}
          <div className="mb-1.5 flex items-center justify-center">
            <div className="relative flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#161920] ring-1 ring-white/10">
              <div className="h-1.5 w-1.5 rounded-full bg-[radial-gradient(circle_at_35%_35%,#38bdf8,#0f172a_70%)] opacity-80" />
            </div>
          </div>

          {/* Inner Display Panel */}
          <div
            ref={screenRef}
            className={cn(
              "relative aspect-[16/10] w-full overflow-hidden bg-white ring-1 ring-black/60",
              isLarge ? "rounded-[10px]" : "rounded-[7px]"
            )}
          >
            <img
              ref={imgRef}
              src={src}
              alt={`${title} masaüstü görünümü (${subtitle})`}
              loading="lazy"
              decoding="async"
              onLoad={() => {
                if (imgRef.current) {
                  imgRef.current.style.transform = "translate3d(0, 0, 0)";
                }
              }}
              className="block w-full h-auto select-none will-change-transform"
            />

            {/* Subtle Anti-Reflective Glass Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.08]"
            />
          </div>
        </div>
      </div>

      {/* Sculpted Brushed Aluminum Stand Neck */}
      <div className="relative flex flex-col items-center">
        <div
          className={cn(
            "relative bg-gradient-to-r from-[#8d939e] via-[#e6e8ec] to-[#8d939e] shadow-[inset_0_4px_8px_rgba(0,0,0,0.28)]",
            isLarge ? "h-8 sm:h-10 w-16 sm:w-20" : "h-4 w-10"
          )}
        >
          {/* Subtle vertical brushed highlight */}
          <div className="absolute inset-y-0 left-1/3 w-px bg-white/35" />
        </div>

        {/* Beveled Aluminum Footplate */}
        <div
          className={cn(
            "rounded-t-sm rounded-b-lg bg-gradient-to-b from-[#e4e7ec] via-[#c5cad3] to-[#989ea9] border-t border-white/70 shadow-[0_14px_28px_-8px_rgba(5,25,45,0.38)]",
            isLarge ? "h-2.5 w-40 sm:w-48" : "h-1.5 w-24"
          )}
        />
      </div>
    </div>
  );
}

export function PhoneScreen({
  imageUrl,
  title = "STONE COUPER Mobil",
  className,
}: {
  imageUrl?: string | null;
  title?: string;
  className?: string;
}) {
  const src = imageUrl || DEFAULT_PHONE_IMAGE;
  const { screenRef, imgRef } = usePingPongScroll();

  return (
    <div className={cn("relative shrink-0", className)}>
      {/* Physical Left Side Buttons (Mute + Volume) */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -left-[2.5px] top-14 h-3 w-[2.5px] rounded-l-sm bg-[#5c606a]"
      />
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -left-[2.5px] top-20 h-6 w-[2.5px] rounded-l-sm bg-[#5c606a]"
      />
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -left-[2.5px] top-28 h-6 w-[2.5px] rounded-l-sm bg-[#5c606a]"
      />
      {/* Physical Right Side Power Button */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -right-[2.5px] top-22 h-9 w-[2.5px] rounded-r-sm bg-[#5c606a]"
      />

      {/* Brushed Titanium Outer Frame */}
      <div className="w-24 sm:w-36 md:w-44 rounded-[20px] sm:rounded-[34px] bg-gradient-to-b from-[#8b909b] via-[#4b4f58] to-[#2c2f36] p-[1.5px] sm:p-[2.5px] shadow-[0_30px_60px_-14px_rgba(5,25,45,0.5),0_12px_24px_-8px_rgba(0,0,0,0.4)]">
        {/* Deep Obsidian Glass Bezel */}
        <div className="relative rounded-[18px] sm:rounded-[31.5px] bg-[#060709] p-[3px] sm:p-[6px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.16)]">
          {/* Phone Inner Screen */}
          <div
            ref={screenRef}
            className="relative aspect-[9/19.2] w-full overflow-hidden rounded-[15px] sm:rounded-[26px] bg-white"
          >
            <img
              ref={imgRef}
              src={src}
              alt={`${title} mobil görünümü`}
              loading="lazy"
              decoding="async"
              onLoad={() => {
                if (imgRef.current) {
                  imgRef.current.style.transform = "translate3d(0, 0, 0)";
                }
              }}
              className="block w-full h-auto select-none will-change-transform"
            />

            {/* Realistic Dynamic Island Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1.5 sm:top-2 left-1/2 -translate-x-1/2 z-10 flex h-2.5 w-9 sm:h-4 sm:w-14 items-center justify-end rounded-full bg-[#050608] px-1 sm:px-1.5 shadow-[0_1px_3px_rgba(0,0,0,0.4)] ring-1 ring-white/10"
            >
              <span className="h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full bg-[radial-gradient(circle_at_35%_35%,#38bdf8,#090d16_75%)]" />
            </div>

            {/* Subtle Glass Reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.09]"
            />

            {/* Bottom Home Indicator */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 sm:bottom-1.5 left-1/2 -translate-x-1/2 h-[2px] sm:h-[3px] w-8 sm:w-12 rounded-full bg-neutral-900/35"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function DeviceShowcase({
  imageUrl,
  phoneImageUrl,
  title = "STONE COUPER",
  subtitle = "Ürün Ekranı",
  className,
}: {
  imageUrl?: string | null;
  phoneImageUrl?: string | null;
  title?: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex items-end",
        className
      )}
    >
      <div className="w-full pr-10 sm:pr-16">
        <ComputerScreen
          size="lg"
          imageUrl={imageUrl}
          title={title}
          subtitle={subtitle}
        />
      </div>
      <div className="absolute right-0 bottom-0 z-10">
        <PhoneScreen imageUrl={phoneImageUrl} title={title} />
      </div>
    </div>
  );
}
