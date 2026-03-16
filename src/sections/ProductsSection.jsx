

import Container from "../components/ui/Container";
import SectionHeader from "../components/ui/SectionHeader";
import ProductCard from "../components/cards/ProductCard";
import { crearLinkWhatsapp } from "../utils/whatsapp";
import { SITE_CONFIG } from "../constants/siteConfig";

export default function ProductsSection({ productos }) {
  return (
    <section id="productos" className="py-16">
      <Container>
        <SectionHeader
          badge="Formatos"
          title="Opciones de compra"
          description="Elige el formato que mejor se adapta a tu consumo y solicita tu pedido en minutos."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {productos.map((producto) => (
            <ProductCard
              key={producto.nombre}
              producto={producto}
              whatsappLink={crearLinkWhatsapp(
                SITE_CONFIG.whatsappNumber,
                `Hola, quiero consultar por ${producto.nombre}.`
              )}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}