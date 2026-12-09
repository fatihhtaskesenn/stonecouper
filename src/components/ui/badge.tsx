import * as React from "react";
import { cn } from "@/lib/utils/cn";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "sky" | "emerald" | "amber" | "slate" | "red";
}

const variantClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "border-neutral-950/10 bg-[#ECEAE4] text-neutral-700",
  sky: "border-sky-600/20 bg-sky-50 text-[#0284C7]",
  emerald: "border-emerald-600/20 bg-emerald-50 text-emerald-700",
  amber: "border-amber-600/20 bg-amber-50 text-amber-700",
  slate: "border-neutral-950/10 bg-white text-neutral-600",
  red: "border-red-600/20 bg-red-50 text-red-700",
};

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variantClasses[variant],
        className
      )}
      {...props}
    />
  );
}
