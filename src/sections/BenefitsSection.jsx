

import Container from "../components/ui/Container";
import SectionHeader from "../components/ui/SectionHeader";
import BenefitCard from "../components/cards/BenefitCard";

export default function BenefitsSection({ beneficios }) {
  return (
    //<section className="bg-white py-16">

   <section className="border-y border-stone-200/60 bg-white/80 py-16 backdrop-blur-sm">
      <Container>
        <SectionHeader
          badge="Beneficios"
          title="Por qué elegirnos"
          description="Entregamos una solución simple, rápida y confiable para calefaccionar tu hogar."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {beneficios.map((item) => (
            <BenefitCard
              key={item.titulo}
              titulo={item.titulo}
              descripcion={item.descripcion}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}