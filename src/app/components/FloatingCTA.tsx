import { Phone, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

export function FloatingCTA() {
  return (
    <div className="fixed bottom-8 right-8 z-[9999] flex flex-col gap-4">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="group"
      >
        <Button
          size="lg"
          className="bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full w-16 h-16 p-0 shadow-2xl group-hover:scale-110 transition-all duration-300 magnetic flex items-center justify-center border-2 border-white/20"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-8 h-8" />
        </Button>
      </a>

      {/* Phone Button */}
      <a href="tel:+1234567890" className="group">
        <Button
          size="lg"
          className="bg-[#1E40AF] hover:bg-[#1e3a8a] text-white rounded-full w-16 h-16 p-0 shadow-2xl group-hover:scale-110 transition-all duration-300 magnetic flex items-center justify-center border-2 border-white/20"
          title="Call now"
        >
          <Phone className="w-8 h-8" />
        </Button>
      </a>
    </div>
  );
}
