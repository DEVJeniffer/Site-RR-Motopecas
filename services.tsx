import { Droplet, Settings, Gauge, Disc3, Cog, ShieldCheck } from "lucide-react"

const services = [
  { icon: Droplet, title: "Troca de óleo", desc: "Óleo e filtro com as melhores marcas do mercado." },
  { icon: Disc3, title: "Freios", desc: "Pastilhas, discos e revisão completa do sistema." },
  { icon: Cog, title: "Transmissão", desc: "Kit relação, corrente e ajustes de precisão." },
  { icon: Gauge, title: "Revisão geral", desc: "Diagnóstico completo antes que o problema piore." },
  { icon: Settings, title: "Manutenção", desc: "Mão de obra especializada e garantia no serviço." },
  { icon: ShieldCheck, title: "Montagem de peças", desc: "Instalação profissional de tudo que você comprar." },
]

export function Services() {
  return (
    <section id="servicos" className="border-b border-border/60 bg-secondary/30 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <span className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Oficina RR
          </span>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase italic tracking-tight text-balance sm:text-5xl">
            Serviços especializados
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Equipe técnica preparada para cuidar da sua moto com peças de qualidade e o melhor custo do Rio.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group flex gap-4 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold uppercase italic tracking-tight">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
