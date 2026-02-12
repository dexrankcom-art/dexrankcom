"use client";

import Image from "next/image";
import { useState } from "react";

type LogoSize = "sm" | "md" | "lg" | "xl";

const SIZE_MAP: Record<LogoSize, number> = {
  sm: 20,
  md: 28,
  lg: 40,
  xl: 64,
};

interface ProtocolLogoProps {
  src?: string;
  name: string;
  size?: LogoSize;
  className?: string;
}

export default function ProtocolLogo({ src, name, size = "md", className }: ProtocolLogoProps) {
  const [hasError, setHasError] = useState(false);
  const dimension = SIZE_MAP[size] ?? SIZE_MAP.md;
  const initial = name?.charAt(0)?.toUpperCase() || "?";

  if (!src || hasError) {
    return (
      <span
        className={`flex items-center justify-center rounded-full bg-[var(--background-tertiary)] text-[var(--foreground-muted)] font-semibold`}
        style={{ width: dimension, height: dimension, fontSize: dimension * 0.55 }}
      >
        {initial}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-[var(--background-tertiary)] ${className ?? ""}`}
      style={{ width: dimension, height: dimension }}
    >
      <Image
        src={src}
        alt={`${name} logo`}
        width={dimension}
        height={dimension}
        className="object-contain rounded-full"
        onError={() => setHasError(true)}
        sizes={`${dimension}px`}
      />
    </span>
  );
}
