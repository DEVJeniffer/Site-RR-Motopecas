import { TopBar } from "@/components/site/top-bar"
import { Header } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { Categories } from "@/components/site/categories"
import { TrocaBanner } from "@/components/site/troca-banner"
import { Services } from "@/components/site/services"
import { Offers } from "@/components/site/offers"
import { Units } from "@/components/site/units"
import { Contact } from "@/components/site/contact"
import { Footer } from "@/components/site/footer"
import { WhatsappFloat } from "@/components/site/whatsapp-float"

export default function Page() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Hero />
        <Categories />
        <TrocaBanner />
        <Services />
        <Offers />
        <Units />
        <Contact />
      </main>
      <Footer />
      <WhatsappFloat />
    </>
  )
}
