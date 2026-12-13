import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/data";

export default function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
        "Hi Avnik Exim, I'd like to discuss an export order."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-600/30 transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-500"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
