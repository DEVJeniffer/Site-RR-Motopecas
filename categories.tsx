import Image from "next/image"
import { MessageCircle } from "lucide-react"
import { CATEGORIES, whatsappLink } from "@/lib/site-data"

export function Categories() {
  return (
    <section id="categorias" className="border-b border-border/60 bg-background py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Nossos Produtos
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase italic tracking-tight text-balance sm:text-5xl">
              Categorias de peças
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Encontre tudo o que sua moto precisa. Não achou? Fale com a gente que a gente encontra.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((cat) => (
            <a
              key={cat.name}
              href={whatsappLink(`Olá! Gostaria de consultar o valor de ${cat.name} para minha moto.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary"
            >
              <div className="relative aspect-square overflow-hidden bg-secondary/40">
                <Image
                  src={cat.image || "/placeholder.svg"}
                  alt={cat.name}
                  fill
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 16vw"
                />
              </div>
              <div className="flex flex-1 flex-col border-t border-border p-3">
                <h3 className="font-display text-lg font-bold uppercase italic tracking-tight text-primary">
                  {cat.name}
                </h3>
                <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{cat.desc}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 self-start rounded bg-primary px-2.5 py-1 font-display text-[0.65rem] font-bold uppercase tracking-wide text-primary-foreground transition-colors group-hover:bg-primary/90">
                  <MessageCircle className="h-3 w-3" aria-hidden="true" />
                  Consultar valor
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
