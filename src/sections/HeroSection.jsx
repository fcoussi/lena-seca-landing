import Container from "../components/common/Container";

export default function HeroSection({ heroImage, whatsappLink }) {
  return (
    <section className="relative overflow-hidden">
      <Container className="grid gap-12 py-14 md:grid-cols-2 md:items-center md:py-24">
        <div>
          <span className="inline-flex rounded-full border border-orange-200 bg-orange-100 px-4 py-1.5 text-sm font-medium text-orange-800 shadow-sm">
            Leña seca para calefacción
          </span>

          <h2 className="mt-5 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Leña seca a domicilio, rápida, confiable y rendidora
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-stone-600 sm:text-lg">
            Venta de leña seca para estufa y calefacción. Atención rápida,
            coordinación directa y formatos pensados para lo que realmente
            necesita tu hogar.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-orange-600 px-6 py-3.5 text-center font-semibold text-white shadow-md transition hover:bg-orange-700 hover:shadow-lg"
            >
              Pedir por WhatsApp
            </a>

            <a
              href="#productos"
              className="rounded-2xl border border-stone-300 bg-white px-6 py-3.5 text-center font-semibold text-stone-800 transition hover:bg-stone-50"
            >
              Ver formatos
            </a>
          </div>

          <div className="mt-8 grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/60 bg-white/80 p-4 shadow-sm backdrop-blur">
              <p className="text-sm font-semibold text-stone-800">Leña seca</p>
              <p className="mt-1 text-xs text-stone-500">Mayor rendimiento</p>
            </div>
            <div className="rounded-2xl border border-white/60 bg-white/80 p-4 shadow-sm backdrop-blur">
              <p className="text-sm font-semibold text-stone-800">Despacho</p>
              <p className="mt-1 text-xs text-stone-500">Coordinado y rápido</p>
            </div>
            <div className="rounded-2xl border border-white/60 bg-white/80 p-4 shadow-sm backdrop-blur">
              <p className="text-sm font-semibold text-stone-800">Atención</p>
              <p className="mt-1 text-xs text-stone-500">Directa por WhatsApp</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-orange-200/50 blur-2xl" />
          <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-amber-300/40 blur-3xl" />

          <div className="relative rounded-[2rem] border border-white/70 bg-white/90 p-5 shadow-2xl backdrop-blur">
            <div className="overflow-hidden rounded-[1.5rem] bg-stone-100">
              <img
                src={heroImage}
                alt="Despacho de leña seca"
                className="h-[420px] w-full object-cover"
              />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-orange-50 p-4 text-center">
                <p className="text-sm font-bold text-orange-800">Seca</p>
                <p className="mt-1 text-xs text-stone-500">Mejor combustión</p>
              </div>
              <div className="rounded-2xl bg-amber-50 p-4 text-center">
                <p className="text-sm font-bold text-amber-800">Rendidora</p>
                <p className="mt-1 text-xs text-stone-500">Más eficiencia</p>
              </div>
              <div className="rounded-2xl bg-green-50 p-4 text-center">
                <p className="text-sm font-bold text-green-800">A domicilio</p>
                <p className="mt-1 text-xs text-stone-500">Coordinación rápida</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}