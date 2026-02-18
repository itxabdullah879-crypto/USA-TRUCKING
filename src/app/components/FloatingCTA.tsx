import { Phone, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

export function FloatingCTA() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="group"
      >
        <Button
          size="lg"
          className="bg-[#25D366] hover:bg-[#25D366]/90 text-white rounded-full w-14 h-14 p-0 shadow-lg group-hover:scale-110 transition-transform magnetic"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </a>

      {/* Phone Button */}
      <a href="tel:+1234567890" className="group">
        <Button
          size="lg"
          className="bg-[#1E40AF] hover:bg-[#1E40AF]/90 text-white rounded-full w-14 h-14 p-0 shadow-lg group-hover:scale-110 transition-transform magnetic"
          title="Call now"
        >
          <Phone className="w-6 h-6" />
        </Button>
      </a>
    </div>
  );
}
