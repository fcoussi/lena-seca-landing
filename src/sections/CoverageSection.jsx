import Container from "../components/ui/Container";
import SectionHeader from "../components/ui/SectionHeader";

export default function CoverageSection({ zonas }) {
  return (
    <section className="bg-stone-900 py-16 text-white">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <SectionHeader
            badge="Cobertura"
            title="Despacho en distintas zonas"
            description="Realizamos entregas según disponibilidad y coordinación previa. Consulta por tu sector para confirmar stock y despacho."
            centered={false}
            light
          />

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