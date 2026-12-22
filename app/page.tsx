import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Farming } from "@/components/Farming";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowToOrder } from "@/components/HowToOrder";
import { Products } from "@/components/Products";
import { WhatsAppBar } from "@/components/WhatsAppButton";
import { localBusinessJsonLd } from "@/data/seo";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenu" tabIndex={-1} className="pb-24 md:pb-0">
        <Hero />
        <Products />
        <Farming />
        <HowToOrder />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
