import type { ReactNode } from "react";

export function GlassCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={[
        "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl",
        "transition duration-300",
        "hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/7",
        "shadow-[0_0_0_1px_rgba(168,85,247,0.12)] hover:shadow-[0_0_0_1px_rgba(139,92,246,0.35),0_0_30px_rgba(139,92,246,0.14)]",
        className ?? "",
      ].join(" ")}
    >
      <div className="pointer-events-none absolute -inset-24 opacity-0 transition duration-300 group-hover:opacity-100">
        <div className="absolute left-1/2 top-0 h-48 w-48 -translate-x-1/2 rounded-full bg-purple-600/20 blur-3xl" />
        <div className="absolute right-0 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-violet-400/15 blur-3xl" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

