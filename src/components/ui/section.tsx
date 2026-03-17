import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-24 py-16 sm:py-20 lg:py-24 ${className ?? ""}`}
    >
      <Container>
        <div className="flex flex-col gap-10">
          <div className="max-w-2xl">
            {eyebrow ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold tracking-wide text-zinc-200">
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-purple-600 to-violet-400 shadow-neon" />
                <span>{eyebrow}</span>
              </div>
            ) : null}
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="mt-4 text-pretty text-base leading-7 text-zinc-300 sm:text-lg">
                {description}
              </p>
            ) : null}
          </div>
          <div>{children}</div>
        </div>
      </Container>
    </section>
  );
}
