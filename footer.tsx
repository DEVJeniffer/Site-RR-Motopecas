import { Phone, MapPin } from "lucide-react"
import { Logo } from "./logo"
import { NAV_LINKS, UNITS, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site-data"

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Tudo para sua moto: peças, acessórios e serviços com qualidade e o melhor atendimento do Rio de Janeiro.
          </p>
          <a
            href="https://instagram.com/rrmotopecasloja"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <InstagramIcon className="h-4 w-4" />
            @rrmotopecasloja
          </a>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-primary">Navegação</h3>
          <ul className="mt-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-primary">Unidades</h3>
          <ul className="mt-4 space-y-3">
            {UNITS.map((u) => (
              <li key={u.name} className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <span className="font-medium text-foreground">{u.name}</span>
                  <br />
                  {u.address}
                </span>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink()}
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
            {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} RR Motopeças. Todos os direitos reservados.</p>
          <p>Feito para quem vive sobre duas rodas.</p>
        </div>
      </div>
    </footer>
  )
}
