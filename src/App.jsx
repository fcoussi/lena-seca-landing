/*
import lena_saco from "./assets/lena-saco.webp";
import lena_camioneta from "./assets/camioneta_lena.jpg";
import lena_camion from "./assets/camion_lena.jpg";


export default function App() {
  const beneficios = [
    {
      titulo: "Leña seca",
      descripcion: "Mayor rendimiento, mejor combustión y menos humo para tu hogar.",
    },
    {
      titulo: "Despacho rápido",
      descripcion: "Coordinamos entregas rápidas según disponibilidad y zona.",
    },
    {
      titulo: "Atención directa",
      descripcion: "Haz tu pedido fácilmente por WhatsApp y resuelve tus dudas al instante.",
    },
  ];

  const productos = [
    {
      nombre: "Saco de leña",
      imagen: lena_saco,
      detalle: "Ideal para compras pequeñas o uso ocasional.",
    },
    {
      nombre: "Media carga",
      imagen: lena_camioneta,
      detalle: "Buena opción para abastecer tu hogar por más tiempo.",
    },
    {
      nombre: "Carga completa",
      imagen: lena_camion,
      detalle: "Pensado para familias o temporadas de mayor consumo.",
    },
  ];

  const zonas = ["Malalhue", "Melefquen", "Lanco", "Panguipulli"];

  return (
    <div className="min-h-screen bg-amber-50 text-stone-800">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="text-lg font-bold sm:text-xl">Leña Alhuemanque</h1>
            <p className="text-xs text-stone-500 sm:text-sm">
              Venta de leña seca a domicilio
            </p>
          </div>

          <a
            href="https://wa.me/56912345678"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-800">
              Leña seca para calefacción
            </span>

            <h2 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              Leña seca a domicilio, rápida y confiable
            </h2>

            <p className="mt-4 max-w-xl text-base text-stone-600 sm:text-lg">
              Venta de leña seca para estufa y calefacción. Atención rápida,
              despacho coordinado y formatos pensados para tu necesidad.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/56912345678"
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl bg-orange-600 px-6 py-3 text-center font-semibold text-white transition hover:bg-orange-700"
              >
                Pedir por WhatsApp
              </a>

              <a
                href="#productos"
                className="rounded-2xl border border-stone-300 bg-white px-6 py-3 text-center font-semibold transition hover:bg-stone-50"
              >
                Ver formatos
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-lg">
            <div className="rounded-2xl bg-stone-100 p-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-orange-700">
                Atención local
              </p>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                Venta de leña seca para hogares
              </h3>
              <p className="mt-4 text-stone-600">
                Compra de forma simple y coordina tu despacho de manera rápida.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-white p-4 shadow-sm">
                  <p className="text-sm font-semibold">Seca</p>
                </div>
                <div className="rounded-xl bg-white p-4 shadow-sm">
                  <p className="text-sm font-semibold">Rendidora</p>
                </div>
                <div className="rounded-xl bg-white p-4 shadow-sm">
                  <p className="text-sm font-semibold">A domicilio</p>
                </div>
              </div>
            </div>
          </div>
        </section>



        <section className="bg-white py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-orange-700">
                Beneficios
              </p>
              <h3 className="mt-2 text-3xl font-bold">Por qué elegirnos</h3>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {beneficios.map((item) => (
                <div
                  key={item.titulo}
                  className="rounded-2xl border border-stone-200 p-6 shadow-sm"
                >
                  <h4 className="text-xl font-bold">{item.titulo}</h4>
                  <p className="mt-3 text-stone-600">{item.descripcion}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="productos" className="py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-orange-700">
                Formatos
              </p>
              <h3 className="mt-2 text-3xl font-bold">Opciones de compra</h3>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {productos.map((producto) => (
                <div
                  key={producto.nombre}
                  className="rounded-2xl bg-white p-6 shadow-md"
                >
                  <h4 className="text-xl font-bold text-center">{producto.nombre}</h4>
                  <div className="p-2">
                    <img src={producto.imagen} className="w-64 h-64 object-cover mx-auto rounded-lg " />
                  </div>
                  <p className="mt-3 text-stone-600">{producto.detalle}</p>
                  <a
                    href="https://wa.me/56956975691"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-block rounded-xl bg-stone-800 px-4 py-2 font-semibold text-white transition hover:bg-stone-900"
                  >
                    Consultar
                  </a>
                </div>
              ))}
            </div>

          </div>
        </section>

        <section className="bg-stone-800 py-14 text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-orange-300">
                  Cobertura
                </p>
                <h3 className="mt-2 text-3xl font-bold">
                  Despacho en distintas zonas
                </h3>
                <p className="mt-4 text-stone-300">
                  Repartimos según disponibilidad y coordinación previa.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-2">
                {zonas.map((zona) => (
                  <div
                    key={zona}
                    className="rounded-2xl bg-stone-700 p-4 text-center font-medium"
                  >
                    {zona}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-orange-700">
              Pedido rápido
            </p>
            <h3 className="mt-2 text-3xl font-bold sm:text-4xl">
              Haz tu pedido hoy mismo
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-stone-600">
              Contáctanos por WhatsApp para consultar stock, formatos y despacho.
            </p>

            <div className="mt-8 flex justify-center gap-4">
              <a
                href="https://wa.me/56912345678"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-block rounded-2xl bg-green-600 px-8 py-4 text-lg font-bold text-white transition hover:bg-green-700"
              >
                Pedir por WhatsApp
              </a>
              <h3>O también</h3>
              <a className="mt-8 inline-block rounded-2xl bg-gray-600 px-8 py-4 text-lg font-bold text-white transition hover:bg-gray-700">Llama al +569 91499499</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-stone-500 sm:px-6">
          © 2026 Leña Alhuemanque - Venta de leña seca a domicilio
        </div>
      </footer>
    </div>
  );
}
  */

import lena_saco from "./assets/lena-saco.webp";
import lena_camioneta from "./assets/camioneta_lena.jpg";
import lena_camion from "./assets/camion_lena.jpg";
import lena_presentacion from "./assets/lena_presentacion.png";

const WHATSAPP_NUMBER = "56912345678";
const PHONE_NUMBER = "+56991499499";

const beneficios = [
  {
    titulo: "Leña seca",
    descripcion:
      "Mayor rendimiento, mejor combustión y menos humo para calefaccionar tu hogar de forma eficiente.",
  },
  {
    titulo: "Despacho rápido",
    descripcion:
      "Coordinamos entregas según disponibilidad y zona para que recibas tu pedido sin complicaciones.",
  },
  {
    titulo: "Atención directa",
    descripcion:
      "Resolvemos tus dudas y tomamos pedidos por WhatsApp de forma simple y rápida.",
  },
];

const productos = [
  {
    nombre: "Saco de leña",
    imagen: lena_saco,
    detalle: "Ideal para compras pequeñas, reposición rápida o uso ocasional.",
  },
  {
    nombre: "Media carga",
    imagen: lena_camioneta,
    detalle: "Excelente opción para abastecer tu hogar por más tiempo con mejor rendimiento.",
  },
  {
    nombre: "Carga completa",
    imagen: lena_camion,
    detalle: "Pensada para familias o temporadas de alto consumo durante el invierno.",
  },
];

const zonas = ["Malalhue", "Melefquén", "Lanco", "Panguipulli"];

const crearLinkWhatsapp = (mensaje) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;

function SectionBadge({ children }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-700">
      {children}
    </p>
  );
}

function SectionTitle({ children }) {
  return (
    <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
      {children}
    </h3>
  );
}

function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-stone-100 text-stone-800">
      <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/90 backdrop-blur">
        <Container className="flex items-center justify-between py-4">
          <div>
            <h1 className="text-lg font-extrabold tracking-tight sm:text-xl">
              Leña Alhuemanque
            </h1>
            <p className="text-xs text-stone-500 sm:text-sm">
              Venta de leña seca a domicilio
            </p>
          </div>

          <a
            href={crearLinkWhatsapp("Hola, quiero consultar por leña seca.")}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700 hover:shadow-md"
          >
            WhatsApp
          </a>
        </Container>
      </header>

      <main>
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
                  href={crearLinkWhatsapp(
                    "Hola, quiero pedir leña seca. ¿Me pueden indicar formatos y despacho?"
                  )}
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
                    src={lena_presentacion}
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
                <article
                  key={item.titulo}
                  className="rounded-3xl border border-stone-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-lg font-bold text-orange-700">
                    ✓
                  </div>

                  <h4 className="text-xl font-bold tracking-tight">{item.titulo}</h4>
                  <p className="mt-3 leading-7 text-stone-600">{item.descripcion}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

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
                <article
                  key={producto.nombre}
                  className="group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                >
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
                      href={crearLinkWhatsapp(
                        `Hola, quiero consultar por ${producto.nombre}.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center justify-center rounded-2xl bg-stone-800 px-5 py-3 font-semibold text-white transition hover:bg-stone-900"
                    >
                      Consultar formato
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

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

        <section className="py-16">
          <Container className="max-w-4xl text-center">
            <SectionBadge>Pedido rápido</SectionBadge>
            <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Haz tu pedido hoy mismo
            </h3>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-stone-600">
              Contáctanos para consultar stock, formatos, cobertura y despacho.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={crearLinkWhatsapp(
                  "Hola, quiero hacer un pedido de leña seca."
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-w-[220px] items-center justify-center rounded-2xl bg-green-600 px-8 py-4 text-lg font-bold text-white shadow-md transition hover:bg-green-700 hover:shadow-lg"
              >
                Pedir por WhatsApp
              </a>

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="inline-flex min-w-[220px] items-center justify-center rounded-2xl bg-stone-700 px-8 py-4 text-lg font-bold text-white shadow-md transition hover:bg-stone-800 hover:shadow-lg"
              >
                Llamar ahora
              </a>
            </div>

            <p className="mt-4 text-sm text-stone-500">
              WhatsApp: +56 9 1234 5678 · Teléfono: +56 9 1499 4999
            </p>
          </Container>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white">
        <Container className="py-6 text-center text-sm text-stone-500">
          © 2026 Leña Alhuemanque · Venta de leña seca a domicilio
        </Container>
      </footer>
    </div>
  );
}

