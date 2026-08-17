export const WHATSAPP_NUMBER = "5521995346469"
export const WHATSAPP_DISPLAY = "(21) 99534-6469"

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Peças", href: "#categorias" },
  { label: "Serviços", href: "#servicos" },
  { label: "Unidades", href: "#unidades" },
  { label: "Ofertas", href: "#ofertas" },
  { label: "Contato", href: "#contato" },
]

export const UNITS = [
  {
    name: "Nova Iguaçu — Matriz",
    address: "R. Oscar Soares, 64 — Centro, Nova Iguaçu - RJ",
    hours: "Seg a Sex: 8h às 18h · Sáb: 8h às 13h",
  },
  {
    name: "Nova Era",
    address: "Av. Abílio Távora, 2536 — Nova Iguaçu - RJ",
    hours: "Seg a Sex: 8h às 18h · Sáb: 8h às 13h",
  },
  {
    name: "Belford Roxo",
    address: "Av. Heliópolis, 706 — Belford Roxo - RJ",
    hours: "Seg a Sex: 8h às 18h · Sáb: 8h às 13h",
  },
]

export const CATEGORIES = [
  { name: "Pneus", image: "/images/cat-pneus.png", desc: "Todas as medidas e marcas" },
  { name: "Capacetes", image: "/images/cat-capacetes.png", desc: "Segurança certificada" },
  { name: "Baterias", image: "/images/cat-baterias.png", desc: "Originais com garantia" },
  { name: "Peças", image: "/images/cat-pecas.png", desc: "Motor, freio e transmissão" },
  { name: "Acessórios", image: "/images/cat-acessorios.png", desc: "Deixe sua moto do seu jeito" },
  { name: "Equipamentos", image: "/images/cat-equipamentos.png", desc: "Proteção para o piloto" },
]
