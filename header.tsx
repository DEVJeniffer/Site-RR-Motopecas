"use client"

import { useState } from "react"
import { Search, MessageCircle, Menu, X } from "lucide-react"
import { Logo } from "./logo"
import { NAV_LINKS, whatsappLink } from "@/lib/site-data"
import { cn } from "@/lib/utils"

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <a href="#inicio" aria-label="RR Motopeças — início">
          <Logo />
        </a>

        <nav className="ml-4 hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-2 font-display text-sm font-semibold uppercase tracking-wide transition-colors",
                i === 0 ? "text-primary" : "text-foreground/80 hover:text-primary",
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <form
          className="ml-auto hidden max-w-xs flex-1 items-center xl:flex"
          role="search"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="relative w-full">
            <input
              type="search"
              placeholder="O que você procura?"
              aria-label="Buscar peças"
              className="w-full rounded-md border border-border bg-secondary/50 py-2.5 pl-4 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" aria-hidden="true" />
          </div>
        </form>

        <a
          href={whatsappLink("Olá! Vim pelo site e gostaria de mais informações.")}
          className="ml-auto hidden items-center gap-2 rounded-md bg-primary px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-[1.03] xl:ml-4 xl:flex"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Falar no WhatsApp
        </a>

        <button
          type="button"
          className="ml-auto rounded-md p-2 text-foreground lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6" aria-label="Navegação móvel">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 font-display text-base font-semibold uppercase tracking-wide text-foreground/90 hover:bg-secondary hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappLink("Olá! Vim pelo site e gostaria de mais informações.")}
              className="mt-2 flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 font-display text-sm font-bold uppercase tracking-wide text-primary-foreground"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Falar no WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
