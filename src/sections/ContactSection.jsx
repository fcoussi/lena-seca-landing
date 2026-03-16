

import Container from "../components/ui/Container";
import SectionHeader from "../components/ui/SectionHeader";
import Button from "../components/ui/Button";
import { SITE_CONFIG } from "../constants/siteConfig";

export default function ContactSection({ whatsappLink, phoneNumber }) {
  return (
    <section className="py-16">
      <Container className="max-w-4xl text-center">
        <SectionHeader
          badge="Pedido rápido"
          title="Haz tu pedido hoy mismo"
          description="Contáctanos para consultar stock, formatos, cobertura y despacho."
        />

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            variant="whatsapp"
            className="inline-flex min-w-[220px] items-center justify-center rounded-2xl bg-green-600 px-8 py-4 text-lg font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-lg"
          >
            Pedir por WhatsApp
          </Button>

          <Button
            href={`tel:${phoneNumber}`}
            variant="darkSoft"
            className="inline-flex min-w-[220px] items-center justify-center rounded-2xl bg-green-600 px-8 py-4 text-lg font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-lg"
          >
            Llamar ahora
          </Button>
        </div>

        <p className="mt-4 text-sm text-stone-500">
          WhatsApp: {SITE_CONFIG.displayWhatsapp} · Teléfono:{" "}
          {SITE_CONFIG.displayPhone}
        </p>
      </Container>
    </section>
  );
}