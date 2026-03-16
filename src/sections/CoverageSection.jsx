import Container from "../components/common/Container";
import SectionBadge from "../components/common/SectionBadge";

export default function CoverageSection({ zonas }) {
  return (
    <section className="bg-stone-900 py-16 text-white">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <SectionBadge>Cobertura</SectionBadge>
            <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Despacho en distintas zonas
            </h3>
            <p className="mt-4 max-w-xl leading-7 text-stone-300">
              Realizamos entregas según disponibilidad y coordinación previa.
              Consulta por tu sector para confirmar stock y despacho.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {zonas.map((zona) => (
              <div
                key={zona}
                className="rounded-2xl border border-stone-700 bg-stone-800 p-5 text-center font-semibold shadow-sm"
              >
                {zona}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}