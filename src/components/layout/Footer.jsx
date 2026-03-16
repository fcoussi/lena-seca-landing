import Container from "../ui/Container";
import { SITE_CONFIG } from "../../constants/siteConfig";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <Container className="py-6 text-center text-sm text-stone-500">
        © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.businessName} ·{" "}
        {SITE_CONFIG.businessDescription}
      </Container>
    </footer>
  );
}