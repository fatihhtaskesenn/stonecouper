import * as React from "react";
import { cn } from "@/lib/utils/cn";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-xl border border-neutral-950/15 bg-white px-3.5 py-2 text-sm text-[#05192D] placeholder:text-neutral-400 transition-colors focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[110px] w-full rounded-xl border border-neutral-950/15 bg-white px-3.5 py-2.5 text-sm text-[#05192D] placeholder:text-neutral-400 transition-colors focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";
