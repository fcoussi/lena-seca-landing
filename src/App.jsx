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
      detalle: "Ideal para compras pequeñas o uso ocasional.",
    },
    {
      nombre: "Media carga",
      detalle: "Buena opción para abastecer tu hogar por más tiempo.",
    },
    {
      nombre: "Carga completa",
      detalle: "Pensado para familias o temporadas de mayor consumo.",
    },
  ];

  const zonas = ["Valdivia", "Paillaco", "La Unión", "Sectores cercanos"];

  return (
    <div className="min-h-screen bg-amber-50 text-stone-800">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="text-lg font-bold sm:text-xl">Leña Sur</h1>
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
                  <h4 className="text-xl font-bold">{producto.nombre}</h4>
                  <p className="mt-3 text-stone-600">{producto.detalle}</p>
                  <a
                    href="https://wa.me/56912345678"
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

            <a
              href="https://wa.me/56912345678"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-block rounded-2xl bg-green-600 px-8 py-4 text-lg font-bold text-white transition hover:bg-green-700"
            >
              Pedir por WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-stone-500 sm:px-6">
          © 2026 Leña Sur - Venta de leña seca a domicilio
        </div>
      </footer>
    </div>
  );
}


/*import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
*/