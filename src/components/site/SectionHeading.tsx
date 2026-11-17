import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  action,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <p className="eyebrow text-primary">{eyebrow}</p>
        <h2 className="mt-3 text-3xl leading-tight font-medium text-balance md:text-5xl">{title}</h2>
        {intro && <p className="mt-4 text-base text-muted-foreground md:text-lg">{intro}</p>}
      </div>
      {action}
    </div>
  );
}
