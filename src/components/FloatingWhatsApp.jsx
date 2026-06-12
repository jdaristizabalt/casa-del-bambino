import { MessageCircle } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function FloatingWhatsApp() {
  const { contact } = siteContent;

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappMessage
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-5 right-5 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl shadow-emerald-900/30 transition hover:scale-105 hover:bg-emerald-400"
    >
      <MessageCircle size={28} />
    </a>
  );
}