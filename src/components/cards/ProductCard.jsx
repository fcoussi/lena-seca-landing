
import Button from "../ui/Button";

export default function ProductCard({ producto, whatsappLink }) {
  return (
    //<article className="group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
     <article className="group overflow-hidden rounded-3xl border border-stone-200/70 bg-white/90 shadow-md shadow-stone-200/40 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="overflow-hidden">
        <img
          src={producto.imagen}
          alt={producto.nombre}
        
          className="h-52 w-full object-cover sm:h-60 md:h-72 transition duration-500 ease-out group-hover:scale-105"
          
        />
      </div>

      <div className="p-6 text-center">
        <h4 className="text-2xl font-bold tracking-tight">{producto.nombre}</h4>
        <p className="mt-3 min-h-[72px] leading-7 text-stone-600">
          {producto.detalle}
        </p>

        <Button
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          variant="dark"
          className="mt-6 px-5 py-3"
        >
          Consultar formato
        </Button>
      </div>
    </article>
  );
}