import { MessageCircle, Phone, Clock } from "lucide-react"
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site-data"

export function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden bg-background py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-card to-secondary/40 p-8 text-center lg:p-12">
          <h2 className="font-display text-4xl font-bold uppercase italic tracking-tight text-balance sm:text-5xl">
            Precisa de uma peça <span className="text-primary">agora</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-foreground/80">
            Chama no WhatsApp e nossa equipe encontra a peça certa para a sua moto com o melhor preço da região.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappLink("Olá! Preciso de ajuda para encontrar uma peça.")}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-7 py-4 font-display text-base font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Falar no WhatsApp
            </a>
            <a
              href={`tel:+${whatsappLink().split("/").pop()}`}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-7 py-4 font-display text-base font-bold uppercase tracking-wide text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {WHATSAPP_DISPLAY}
            </a>
          </div>

          <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
            Seg a Sex: 8h às 18h · Sáb: 8h às 13h
          </p>
        </div>
      </div>
    </section>
  )
}
