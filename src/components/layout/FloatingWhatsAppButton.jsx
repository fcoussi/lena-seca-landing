import { SITE_CONFIG } from "../../constants/siteConfig";

export default function FloatingWhatsAppButton({ whatsappLink }) {
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noreferrer"
      aria-label="Abrir WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-2xl text-white shadow-lg transition hover:scale-105 hover:bg-green-700"
      title={`Escribir a WhatsApp ${SITE_CONFIG.displayWhatsapp}`}
    >
      💬
    </a>
  );
}