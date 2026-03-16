export default function ProductCard({ producto, whatsappLink }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <div className="overflow-hidden">
        <img
          src={producto.imagen}
          alt={producto.nombre}
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-6 text-center">
        <h4 className="text-2xl font-bold tracking-tight">{producto.nombre}</h4>
        <p className="mt-3 min-h-[72px] leading-7 text-stone-600">
          {producto.detalle}
        </p>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center justify-center rounded-2xl bg-stone-800 px-5 py-3 font-semibold text-white transition hover:bg-stone-900"
        >
          Consultar formato
        </a>
      </div>
    </article>
  );
}