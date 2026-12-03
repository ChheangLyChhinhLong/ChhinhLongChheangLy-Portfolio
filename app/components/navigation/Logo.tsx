"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { brandName } from "@/app/data/site";

export type LogoVariant = "code" | "gradient" | "terminal";

type LogoProps = {
  variant?: LogoVariant;
  compact?: boolean;
  showStatus?: boolean;
  className?: string;
};

const MotionLink = motion(Link);

export default function Logo({ variant = "code", compact = false, showStatus = false, className = "" }: LogoProps) {
  return (
    <MotionLink
      href="/"
      aria-label={`${brandName} home`}
      className={`group relative flex min-h-[44px] items-center gap-3 ${className}`}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.96 }}
    >
      <motion.span
        className="logo-mark relative grid h-10 w-10 shrink-0 place-items-center"
        whileHover={{ rotate: variant === "code" ? -5 : 5, scale: 1.08 }}
        transition={{ type: "spring", stiffness: 360, damping: 18 }}
      >
        <Image src="/logo.svg" alt="" width={40} height={40} priority className="logo-mark-image" />
        <span className="logo-mark-ring" aria-hidden="true" />
        {showStatus ? <span className="logo-status" aria-label="Available for projects" /> : null}
      </motion.span>
      <span className={`${compact ? "hidden sm:block" : "block"} text-sm font-bold tracking-tight text-zinc-900 dark:text-white`}>
        {variant === "terminal" ? `~/${brandName.toLowerCase()}` : <>{brandName}<span className="text-[#ff5538]">.</span></>}
      </span>
    </MotionLink>
  );
}