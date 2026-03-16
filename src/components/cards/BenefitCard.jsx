
export default function BenefitCard({ titulo, descripcion }) {
  return (
    <article className="rounded-3xl border border-stone-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-lg font-bold text-orange-700">
        ✓
      </div>

      <h4 className="text-xl font-bold tracking-tight">{titulo}</h4>
      <p className="mt-3 leading-7 text-stone-600">{descripcion}</p>
    </article>
  );
}