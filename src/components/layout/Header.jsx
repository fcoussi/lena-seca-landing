import Container from "../common/Container";

export default function Header({ whatsappLink }) {
  return (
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
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700 hover:shadow-md"
        >
          WhatsApp
        </a>
      </Container>
    </header>
  );
}