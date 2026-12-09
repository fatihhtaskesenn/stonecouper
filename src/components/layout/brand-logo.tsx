import Image from "next/image";
import { cn } from "@/lib/utils/cn";

interface BrandLogoProps {
  variant?: "dark-bg" | "light-bg";
  size?: "sm" | "md" | "lg";
  logoUrl?: string;
  logoWhiteUrl?: string;
  className?: string;
  priority?: boolean;
}

const SIZE_CLASSES = {
  sm: "h-9 sm:h-10",
  md: "h-10 sm:h-11",
  lg: "h-14 sm:h-16",
};

export function BrandLogo({
  variant = "dark-bg",
  size = "md",
  logoUrl = "/logo/stone-couper-logo.png",
  logoWhiteUrl = "/logo/stone-couper-logo-white.png",
  className,
  priority = false,
}: BrandLogoProps) {
  const src = variant === "dark-bg" ? logoWhiteUrl : logoUrl;

  return (
    <span className={cn("inline-flex items-center shrink-0", className)}>
      <Image
        src={src}
        alt="STONE COUPER"
        width={300}
        height={100}
        priority={priority}
        className={cn("w-auto object-contain select-none", SIZE_CLASSES[size])}
      />
    </span>
  );
}
