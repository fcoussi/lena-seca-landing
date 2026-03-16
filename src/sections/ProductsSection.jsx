import Container from "../components/common/Container";
import SectionBadge from "../components/common/SectionBadge";
import SectionTitle from "../components/common/SectionTitle";
import ProductCard from "../components/cards/ProductCard";
import { crearLinkWhatsapp } from "../utils/whatsapp";
import { WHATSAPP_NUMBER } from "../data/landingData";

export default function ProductsSection({ productos }) {
  return (
    <section id="productos" className="py-16">
      <Container>
        <div className="text-center">
          <SectionBadge>Formatos</SectionBadge>
          <SectionTitle>Opciones de compra</SectionTitle>
          <p className="mx-auto mt-4 max-w-2xl text-stone-600">
            Elige el formato que mejor se adapta a tu consumo y solicita tu pedido en minutos.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {productos.map((producto) => (
            <ProductCard
              key={producto.nombre}
              producto={producto}
              whatsappLink={crearLinkWhatsapp(
                WHATSAPP_NUMBER,
                `Hola, quiero consultar por ${producto.nombre}.`
              )}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}