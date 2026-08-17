import { MapPin, Clock, Navigation } from "lucide-react"
import { UNITS } from "@/lib/site-data"

export function Units() {
  return (
    <section id="unidades" className="border-b border-border/60 bg-secondary/30 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <span className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Onde estamos
          </span>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase italic tracking-tight text-balance sm:text-5xl">
            Nossas unidades
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {UNITS.map((u) => (
            <div key={u.name} className="flex flex-col rounded-lg border border-border bg-card p-6">
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-bold uppercase italic tracking-tight">{u.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{u.address}</p>
              <p className="mt-3 flex items-start gap-2 text-xs text-muted-foreground">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                {u.hours}
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(u.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 self-start rounded-md border border-border px-4 py-2 font-display text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Como chegar
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
