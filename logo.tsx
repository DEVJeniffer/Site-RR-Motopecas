import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 leading-none select-none", className)}>
      <div className="flex flex-col">
        <div className="flex items-center gap-1">
          <span className="font-display text-3xl font-bold italic tracking-tight text-foreground">RR</span>
          <span className="font-display text-3xl font-bold italic tracking-tighter text-primary">//</span>
        </div>
        <span className="font-display text-[0.6rem] font-semibold uppercase tracking-[0.35em] text-primary">
          Motopeças
        </span>
      </div>
    </div>
  )
}
