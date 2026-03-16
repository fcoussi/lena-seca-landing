
/*
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

import HeroSection from "./sections/HeroSection";
import BenefitsSection from "./sections/BenefitsSection";
import ProductsSection from "./sections/ProductsSection";
import CoverageSection from "./sections/CoverageSection";
import ContactSection from "./sections/ContactSection";

import {
  beneficios,
  productos,
  zonas,
  heroImage,
  WHATSAPP_NUMBER,
  PHONE_NUMBER,
} from "./data/landingData";

import { crearLinkWhatsapp } from "./utils/whatsapp";

export default function App() {
  const whatsappHeaderLink = crearLinkWhatsapp(
    WHATSAPP_NUMBER,
    "Hola, quiero consultar por leña seca."
  );

  const whatsappHeroLink = crearLinkWhatsapp(
    WHATSAPP_NUMBER,
    "Hola, quiero pedir leña seca. ¿Me pueden indicar formatos y despacho?"
  );

  const whatsappContactLink = crearLinkWhatsapp(
    WHATSAPP_NUMBER,
    "Hola, quiero hacer un pedido de leña seca."
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-stone-100 text-stone-800">
      <Header whatsappLink={whatsappHeaderLink} />

      <main>
        <HeroSection
          heroImage={heroImage}
          whatsappLink={whatsappHeroLink}
        />
        <BenefitsSection beneficios={beneficios} />
        <ProductsSection productos={productos} />
        <CoverageSection zonas={zonas} />
        <ContactSection
          whatsappLink={whatsappContactLink}
          phoneNumber={PHONE_NUMBER}
        />
      </main>

      <Footer />
    </div>
  );
}

*/

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import FloatingWhatsAppButton from "./components/layout/FloatingWhatsAppButton";

import HeroSection from "./sections/HeroSection";
import BenefitsSection from "./sections/BenefitsSection";
import ProductsSection from "./sections/ProductsSection";
import CoverageSection from "./sections/CoverageSection";
import ContactSection from "./sections/ContactSection";

import { beneficios, productos, zonas, heroImage } from "./data/landingData";
import { SITE_CONFIG } from "./constants/siteConfig";
import { crearLinkWhatsapp } from "./utils/whatsapp";

export default function App() {
  const whatsappHeaderLink = crearLinkWhatsapp(
    SITE_CONFIG.whatsappNumber,
    "Hola, quiero consultar por leña seca."
  );

  const whatsappHeroLink = crearLinkWhatsapp(
    SITE_CONFIG.whatsappNumber,
    "Hola, quiero pedir leña seca. ¿Me pueden indicar formatos y despacho?"
  );

  const whatsappContactLink = crearLinkWhatsapp(
    SITE_CONFIG.whatsappNumber,
    "Hola, quiero hacer un pedido de leña seca."
  );

  const whatsappFloatingLink = crearLinkWhatsapp(
    SITE_CONFIG.whatsappNumber,
    "Hola, quiero más información sobre la leña."
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-stone-100 text-stone-800">
      <Header whatsappLink={whatsappHeaderLink} />

      <main>
        <HeroSection
          heroImage={heroImage}
          whatsappLink={whatsappHeroLink}
        />
        <BenefitsSection beneficios={beneficios} />
        <ProductsSection productos={productos} />
        <CoverageSection zonas={zonas} />
        <ContactSection
          whatsappLink={whatsappContactLink}
          phoneNumber={SITE_CONFIG.phoneNumber}
        />
      </main>

      <Footer />
      <FloatingWhatsAppButton whatsappLink={whatsappFloatingLink} />
    </div>
  );
}