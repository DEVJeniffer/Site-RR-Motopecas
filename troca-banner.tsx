import { Wrench } from "lucide-react"
import { whatsappLink } from "@/lib/site-data"

export function TrocaBanner() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-6 text-center sm:flex-row sm:justify-center sm:gap-6 sm:text-left lg:py-7">
        <Wrench className="h-10 w-10 shrink-0" aria-hidden="true" />
        <p className="font-display text-3xl font-bold uppercase italic tracking-tight sm:text-4xl">
          Troca grátis{" "}
          <span className="font-sans text-lg font-medium normal-case not-italic sm:text-xl">
            na compra da sua peça!
          </span>
        </p>
        <a
          href={whatsappLink("Olá! Quero saber mais sobre a Troca Grátis.")}
          className="rounded-md bg-background px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-foreground transition-transform hover:scale-[1.03]"
        >
          Saiba mais
        </a>
      </div>
    </section>
  )
}
