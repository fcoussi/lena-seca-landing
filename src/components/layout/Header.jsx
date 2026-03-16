
import Container from "../ui/Container";
import Button from "../ui/Button";
import { SITE_CONFIG } from "../../constants/siteConfig";

export default function Header({ whatsappLink }) {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/90 backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <div>
          <h1 className="text-lg font-extrabold tracking-tight sm:text-xl">
            {SITE_CONFIG.businessName}
          </h1>
          <p className="text-xs text-stone-500 sm:text-sm">
            {SITE_CONFIG.businessDescription}
          </p>
        </div>

        <Button
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          variant="whatsapp"
          className="px-4 py-2 text-sm"
          
        >
          WhatsApp
        </Button>
      </Container>
    </header>
  );
}