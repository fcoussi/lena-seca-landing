import Container from "../components/common/Container";
import SectionBadge from "../components/common/SectionBadge";
import SectionTitle from "../components/common/SectionTitle";
import BenefitCard from "../components/cards/BenefitCard";

export default function BenefitsSection({ beneficios }) {
  return (
    <section className="bg-white py-16">
      <Container>
        <div className="text-center">
          <SectionBadge>Beneficios</SectionBadge>
          <SectionTitle>Por qué elegirnos</SectionTitle>
          <p className="mx-auto mt-4 max-w-2xl text-stone-600">
            Entregamos una solución simple, rápida y confiable para calefaccionar tu hogar.
          </p>
        </div>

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