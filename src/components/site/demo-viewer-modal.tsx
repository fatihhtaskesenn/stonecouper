"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Monitor, Smartphone, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const DESKTOP_VIRTUAL_WIDTH = 1760;
const MIN_BOOT_DURATION_MS = 2000;
const emptySubscribe = () => () => {};

interface DemoViewerModalProps {
  open: boolean;
  openedAt?: number;
  sector: string;
  demoUrl: string;
  onClose: () => void;
}

function DemoBootScreen({
  visible,
  compact = false,
}: {
  visible: boolean;
  compact?: boolean;
}) {
  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "absolute inset-0 z-20 flex flex-col items-center justify-center gap-6 bg-gradient-to-b from-[#F7F6F2] via-[#FFFFFF] to-[#F1EFE9] px-6 transition-opacity duration-500 ease-out",
        visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo/stone-couper-logo.png"
        alt="STONE COUPER"
        className={cn(
          "h-auto object-contain select-none animate-pulse",
          compact ? "w-[210px]" : "w-[280px] sm:w-[360px] lg:w-[440px]"
        )}
      />

      <div className="flex flex-col items-center gap-3">
        <div
          className={cn(
            "relative h-[3px] overflow-hidden rounded-full bg-[#05192D]/12",
            compact ? "w-36" : "w-48 sm:w-60"
          )}
        >
          <div className="animate-sc-boot-bar h-full w-[45%] rounded-full bg-gradient-to-r from-[#05192D]/40 via-[#05192D] to-[#0284C7]" />
        </div>
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#05192D]/50">
          Canlı demo yükleniyor
        </p>
      </div>
    </div>
  );
}

export function DemoViewerModal({
  open,
  openedAt = 0,
  sector,
  demoUrl,
  onClose,
}: DemoViewerModalProps) {
  const isClient = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [viewport, setViewport] = React.useState<"desktop" | "mobile">(() =>
    typeof window !== "undefined" && window.innerWidth < 768 ? "mobile" : "desktop"
  );
  const [isMobileScreen, setIsMobileScreen] = React.useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [loadedUrls, setLoadedUrls] = React.useState<Record<string, boolean>>({});
  const [settledOpenedAt, setSettledOpenedAt] = React.useState(0);
  const screenBoxRef = React.useRef<HTMLDivElement>(null);
  const [screenSize, setScreenSize] = React.useState({ width: 0, height: 0 });

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = () => setIsMobileScreen(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  React.useEffect(() => {
    if (!open || !openedAt) return;
    const timer = window.setTimeout(() => {
      setSettledOpenedAt(openedAt);
    }, MIN_BOOT_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [open, openedAt]);

  const isIframeLoaded = Boolean(demoUrl) && Boolean(loadedUrls[demoUrl]);
  const isMinBootWaiting =
    open && openedAt > 0 && settledOpenedAt !== openedAt;
  const isLoading = Boolean(demoUrl) && (!isIframeLoaded || isMinBootWaiting);

  const markLoaded = React.useCallback((url: string) => {
    setLoadedUrls((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
  }, []);

  React.useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (
        (e.ctrlKey || e.metaKey) &&
        ["c", "u", "s"].includes(e.key.toLowerCase())
      ) {
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  React.useEffect(() => {
    if (!demoUrl) return;
    const el = screenBoxRef.current;
    if (!el) return;

    const update = () => {
      if (el.clientWidth > 0 && el.clientHeight > 0) {
        setScreenSize({ width: el.clientWidth, height: el.clientHeight });
      }
    };
    update();

    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [demoUrl, open, viewport]);

  if (!demoUrl || !isClient) return null;

  const isDesktop = !isMobileScreen && viewport === "desktop";
  const scale =
    isDesktop && screenSize.width > 0 && screenSize.width < DESKTOP_VIRTUAL_WIDTH
      ? screenSize.width / DESKTOP_VIRTUAL_WIDTH
      : 1;
  const scaledIframeWidth = isDesktop && scale < 1 ? DESKTOP_VIRTUAL_WIDTH : undefined;
  const scaledIframeHeight =
    isDesktop && scale < 1 && screenSize.height > 0
      ? Math.ceil(screenSize.height / scale)
      : undefined;

  return createPortal(
    <div
      role="dialog"
      aria-modal={open ? "true" : undefined}
      aria-hidden={!open}
      aria-label={`${sector} Canlı Demo Önizleme`}
      onContextMenu={(e) => e.preventDefault()}
      onCopy={(e) => e.preventDefault()}
      onCut={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      onAuxClick={(e) => {
        if (e.button === 1) e.preventDefault();
      }}
      onMouseDown={(e) => {
        if (e.button === 1) e.preventDefault();
      }}
      onClick={(e) => {
        if (open && e.target === e.currentTarget) onClose();
      }}
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05192D]/55 p-2.5 backdrop-blur-md transition-opacity duration-200 select-none sm:p-4 lg:p-5",
        open
          ? "opacity-100 pointer-events-auto visible"
          : "opacity-0 pointer-events-none invisible"
      )}
    >
      {/* Discreet floating controls — Bilgisayar/Mobil switcher desktop-only */}
      <div className="mb-2.5 flex w-full max-w-[1460px] shrink-0 items-center justify-between gap-2 px-0.5 sm:px-1">
        <div className="hidden md:flex items-center gap-1 rounded-xl border border-white/15 bg-[#05192D]/75 p-1 backdrop-blur-md">
          <button
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={() => setViewport("desktop")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] sm:px-3 sm:text-xs font-medium transition-colors cursor-pointer",
              isDesktop
                ? "bg-white text-[#05192D] shadow-sm"
                : "text-white/75 hover:text-white"
            )}
          >
            <Monitor className="h-3.5 w-3.5" />
            Bilgisayar
          </button>
          <button
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={() => setViewport("mobile")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] sm:px-3 sm:text-xs font-medium transition-colors cursor-pointer",
              !isDesktop
                ? "bg-white text-[#05192D] shadow-sm"
                : "text-white/75 hover:text-white"
            )}
          >
            <Smartphone className="h-3.5 w-3.5" />
            Mobil
          </button>
        </div>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <Link
            href={`/contact?service=${encodeURIComponent(sector + " Sistemi")}`}
            tabIndex={open ? 0 : -1}
            onClick={onClose}
            className="btn-sc-light group inline-flex h-9 items-center gap-1 px-3 sm:px-4 text-[11px] sm:text-xs"
          >
            <span className="sm:hidden">Talep Et</span>
            <span className="hidden sm:inline">Bu Sistemi Talep Et</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <button
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={onClose}
            aria-label="Demoyu kapat"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/20 bg-[#05192D]/75 text-white backdrop-blur-md transition-all hover:bg-white hover:text-[#05192D] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Unified hardware shell keeping ONE persistent iframe — 0ms Laptop <-> Mobile switching */}
      <motion.div
        animate={open ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "relative flex min-h-0 flex-col items-center justify-center transition-[width,max-width,max-height,padding] duration-300 ease-out",
          isDesktop
            ? "w-full max-w-[1460px] flex-1 px-2 sm:px-5"
            : "flex-1 w-[360px] sm:w-[400px] max-w-[94vw] max-h-[820px]"
        )}
      >
        {/* Physical titanium side buttons (mobile hardware frame on all viewports) */}
        {!isDesktop ? (
          <>
            <div aria-hidden="true" className="absolute -left-[2.5px] sm:-left-[3px] top-[18%] h-6 sm:h-7 w-[2.5px] sm:w-[3px] rounded-l bg-[#757b88]" />
            <div aria-hidden="true" className="absolute -left-[2.5px] sm:-left-[3px] top-[28%] h-10 sm:h-12 w-[2.5px] sm:w-[3px] rounded-l bg-[#757b88]" />
            <div aria-hidden="true" className="absolute -left-[2.5px] sm:-left-[3px] top-[38%] h-10 sm:h-12 w-[2.5px] sm:w-[3px] rounded-l bg-[#757b88]" />
            <div aria-hidden="true" className="absolute -right-[2.5px] sm:-right-[3px] top-[30%] h-14 sm:h-16 w-[2.5px] sm:w-[3px] rounded-r bg-[#757b88]" />
          </>
        ) : null}

        {/* Outer metallic body (MacBook lid vs Titanium iPhone chassis) */}
        <div
          className={cn(
            "relative flex w-full min-h-0 flex-col transition-[border-radius,padding,box-shadow] duration-300",
            isDesktop
              ? "aspect-[16/10] sm:aspect-auto sm:flex-1 rounded-t-[16px] sm:rounded-t-[20px] rounded-b-[4px] bg-gradient-to-b from-[#e4e7ed] via-[#c4cad4] to-[#939ba9] p-[2.5px] sm:p-[3px] pb-[2px] shadow-[0_28px_75px_-16px_rgba(0,0,0,0.62)]"
              : "flex-1 rounded-[38px] sm:rounded-[44px] bg-gradient-to-b from-[#b8beca] via-[#6b717e] to-[#32363f] p-[3px] sm:p-[3.5px] shadow-[0_32px_75px_-16px_rgba(0,0,0,0.68),0_12px_28px_-8px_rgba(0,0,0,0.4)]"
          )}
        >
          {/* Black glass bezel */}
          <div
            className={cn(
              "relative flex h-full w-full flex-col overflow-hidden bg-[#080a0e] transition-[border-radius,padding] duration-300",
              isDesktop
                ? "rounded-t-[13.5px] sm:rounded-t-[17px] rounded-b-[2px] px-[6px] pt-[10px] pb-[6px] sm:px-[12px] sm:pt-[14px] sm:pb-[12px]"
                : "rounded-[35px] sm:rounded-[40.5px] p-[7px] sm:p-[9px]"
            )}
          >
            {/* Top camera notch (MacBook notch vs iPhone Dynamic Island) */}
            {isDesktop ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 z-20 -translate-x-1/2 flex h-[12px] w-[82px] sm:h-[16px] sm:w-[112px] items-center justify-center gap-1.5 sm:gap-2 rounded-b-[8px] sm:rounded-b-[10px] bg-[#080a0e] shadow-sm"
              >
                <span className="h-[4px] w-[4px] sm:h-[5px] sm:w-[5px] rounded-full bg-[#152238] ring-1 ring-sky-400/35" />
                <span className="h-[3px] w-[3px] sm:h-[3.5px] sm:w-[3.5px] rounded-full bg-emerald-400/80 shadow-[0_0_5px_rgba(52,211,153,0.75)]" />
              </div>
            ) : (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[13px] sm:top-[16px] left-1/2 z-20 -translate-x-1/2 flex h-[19px] w-[78px] sm:h-[22px] sm:w-[92px] items-center justify-end rounded-full bg-[#050608] px-2 sm:px-2.5 shadow-md ring-1 ring-white/10"
              >
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#111c2d] ring-1 ring-sky-400/25" />
              </div>
            )}

            {/* Screen viewport — single persistent iframe inside */}
            <div
              ref={screenBoxRef}
              className={cn(
                "relative flex-1 min-h-0 w-full overflow-hidden bg-[#F7F6F2] transition-[border-radius] duration-300",
                isDesktop ? "rounded-[5px] sm:rounded-[6px] ring-1 ring-white/10" : "rounded-[28px] sm:rounded-[32px]"
              )}
            >
              <DemoBootScreen visible={isLoading} compact={!isDesktop} />

              <iframe
                key={demoUrl}
                src={demoUrl}
                title={`${sector} Canlı Demo`}
                onLoad={() => markLoaded(demoUrl)}
                referrerPolicy="no-referrer"
                sandbox="allow-scripts allow-same-origin allow-forms"
                allow=""
                draggable={false}
                style={
                  isDesktop && scale < 1 && scaledIframeWidth && scaledIframeHeight
                    ? {
                        width: `${scaledIframeWidth}px`,
                        height: `${scaledIframeHeight}px`,
                        transform: `scale(${scale})`,
                        transformOrigin: "top left",
                      }
                    : undefined
                }
                className={cn(
                  "border-0 bg-white",
                  (!isDesktop || scale === 1) && "h-full w-full"
                )}
              />
            </div>
          </div>
        </div>

        {/* Laptop Hinge + Wider Brushed-Aluminum Base Deck (desktop only) */}
        {isDesktop ? (
          <div aria-hidden="true" className="relative flex w-full shrink-0 flex-col items-center">
            <div className="h-[5px] w-[86%] bg-gradient-to-r from-[#161920] via-[#343a46] to-[#161920] shadow-inner" />

            <div className="relative h-[16px] sm:h-[20px] w-[104%] sm:w-[105%] rounded-t-[3px] rounded-b-[16px] bg-gradient-to-b from-[#eef0f4] via-[#cfd4de] to-[#929aa8] shadow-[0_18px_36px_-6px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.95)]">
              <div className="mx-auto h-[6px] sm:h-[7px] w-[96px] sm:w-[128px] rounded-b-[8px] bg-gradient-to-b from-[#8b92a0] via-[#aeb5c2] to-[#c9ced8] shadow-[inset_0_2px_3px_rgba(0,0,0,0.28)]" />
              <div className="absolute inset-x-4 bottom-0 h-[3px] rounded-b-full bg-gradient-to-r from-transparent via-[#525866]/70 to-transparent" />
            </div>

            <div className="flex w-[90%] justify-between px-4">
              <div className="h-[3px] w-10 rounded-b-full bg-[#1a1e26]/80" />
              <div className="h-[3px] w-10 rounded-b-full bg-[#1a1e26]/80" />
            </div>
          </div>
        ) : null}
      </motion.div>
    </div>,
    document.body
  );
}
