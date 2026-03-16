import Container from "../components/common/Container";
import SectionBadge from "../components/common/SectionBadge";

export default function ContactSection({ whatsappLink, phoneNumber }) {
  return (
    <section className="py-16">
      <Container className="max-w-4xl text-center">
        <SectionBadge>Pedido rápido</SectionBadge>
        <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Haz tu pedido hoy mismo
        </h3>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-stone-600">
          Contáctanos para consultar stock, formatos, cobertura y despacho.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-w-[220px] items-center justify-center rounded-2xl bg-green-600 px-8 py-4 text-lg font-bold text-white shadow-md transition hover:bg-green-700 hover:shadow-lg"
          >
            Pedir por WhatsApp
          </a>

          <a
            href={`tel:${phoneNumber}`}
            className="inline-flex min-w-[220px] items-center justify-center rounded-2xl bg-stone-700 px-8 py-4 text-lg font-bold text-white shadow-md transition hover:bg-stone-800 hover:shadow-lg"
          >
            Llamar ahora
          </a>
        </div>

        <p className="mt-4 text-sm text-stone-500">
          WhatsApp: +56 9 1234 5678 · Teléfono: +56 9 1499 4999
        </p>
      </Container>
    </section>
  );
}