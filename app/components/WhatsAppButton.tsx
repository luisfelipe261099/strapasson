import { whatsappLink } from "@/lib/site";
import { WhatsApp } from "./icons";

export default function WhatsAppButton() {
  return (
    <a
      className="wa-float"
      href={whatsappLink()}
      target="_blank"
      rel="noopener"
      aria-label="Conversar no WhatsApp"
    >
      <span className="wa-ic">
        <WhatsApp />
      </span>
      <span className="wa-label">Fale no WhatsApp</span>
    </a>
  );
}
