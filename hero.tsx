import Image from "next/image"
import { Search, MessageCircle, BadgeCheck, ShieldCheck, DollarSign, Headphones } from "lucide-react"
import { whatsappLink } from "@/lib/site-data"

const badges = [
  { icon: BadgeCheck, label: "Qualidade Garantida" },
  { icon: ShieldCheck, label: "Peças Originais" },
  { icon: DollarSign, label: "Melhores Preços" },
  { icon: Headphones, label: "Atendimento Especializado" },
]

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden border-b border-border/60 bg-background">
      {/* background moto */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-3/5">
        <Image
          src="/images/hero-moto.png"
          alt="Moto esportiva amarela e preta"
          fill
          priority
          className="object-cover object-right opacity-70 lg:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-transparent lg:via-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* giant watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1/4 hidden font-display text-[12rem] font-bold italic leading-none tracking-tighter text-foreground/[0.04] lg:block"
      >
        RR
      </span>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="max-w-xl">
          <h1 className="font-display text-5xl font-bold uppercase italic leading-[0.92] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Tudo para
            <br />
            <span className="text-primary">sua moto!</span>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-foreground/80">
            Peças, acessórios e serviços com qualidade e o melhor atendimento do Rio de Janeiro.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#categorias"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 font-display text-base font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
              Consultar Peça
            </a>
            <a
              href={whatsappLink("Olá! Quero consultar uma peça para minha moto.")}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-secondary/60 px-6 py-3.5 font-display text-base font-bold uppercase tracking-wide text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Falar no WhatsApp
            </a>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {badges.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/40 text-primary">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-display text-xs font-semibold uppercase leading-tight tracking-wide text-foreground/90">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
