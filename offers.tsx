import Image from "next/image"
import { MessageCircle, Tag } from "lucide-react"
import { whatsappLink } from "@/lib/site-data"

const offers = [
  {
    tag: "Oferta da semana",
    title: "Kit relação completo",
    desc: "Corrente, coroa e pinhão com garantia e montagem inclusa.",
    image: "/images/cat-pecas.png",
  },
  {
    tag: "Mais vendido",
    title: "Pneus dianteiro + traseiro",
    desc: "Combo com montagem e balanceamento grátis na loja.",
    image: "/images/cat-pneus.png",
  },
  {
    tag: "Segurança em 1º",
    title: "Capacete + viseira",
    desc: "Modelos certificados com preços imbatíveis para você pilotar tranquilo.",
    image: "/images/cat-capacetes.png",
  },
]

export function Offers() {
  return (
    <section id="ofertas" className="border-b border-border/60 bg-background py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <span className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Aproveite
          </span>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase italic tracking-tight text-balance sm:text-5xl">
            Ofertas em destaque
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {offers.map((o) => (
            <article
              key={o.title}
              className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary/40">
                <Image
                  src={o.image || "/placeholder.svg"}
                  alt={o.title}
                  fill
                  className="object-contain p-6 transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded bg-primary px-2.5 py-1 font-display text-[0.65rem] font-bold uppercase tracking-wide text-primary-foreground">
                  <Tag className="h-3 w-3" aria-hidden="true" />
                  {o.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-2xl font-bold uppercase italic tracking-tight">{o.title}</h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-muted-foreground">{o.desc}</p>
                <a
                  href={whatsappLink(`Olá! Quero aproveitar a oferta: ${o.title}.`)}
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Pedir no WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
