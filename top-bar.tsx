import { MapPin, Phone } from "lucide-react"
import { UNITS, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site-data"

export function TopBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2 text-xs font-medium sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-1">
          {UNITS.map((u) => (
            <li key={u.name} className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="uppercase tracking-wide">
                {u.name.replace(" — Matriz", "")} — {u.address.split(" — ")[0]}
              </span>
            </li>
          ))}
        </ul>
        <a
          href={whatsappLink()}
          className="flex items-center gap-1.5 font-semibold transition-opacity hover:opacity-80"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          {WHATSAPP_DISPLAY}
        </a>
      </div>
    </div>
  )
}
