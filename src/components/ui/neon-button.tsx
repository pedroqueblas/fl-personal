import Link from "next/link";
import type { ReactNode } from "react";

export function NeonButton({
  href,
  children,
  icon,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  variant?: "primary" | "secondary";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-wide transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70";
  const primary =
    "bg-gradient-to-r from-purple-600 to-violet-400 text-black shadow-neon hover:brightness-110 active:brightness-95";
  const secondary =
    "border border-white/15 bg-white/5 text-zinc-100 hover:border-white/25 hover:bg-white/7";

  return (
    <Link href={href} className={`${base} ${variant === "primary" ? primary : secondary}`}>
      <span className="text-neon">{children}</span>
      {icon ? <span className="opacity-90">{icon}</span> : null}
    </Link>
  );
}

