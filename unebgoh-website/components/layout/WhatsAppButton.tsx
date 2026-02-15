"use client";

import { MessageCircle } from "lucide-react";
import { useState } from "react";

const WhatsAppButton = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const whatsappNumber = "50941526720";
  const message = encodeURIComponent("Bonjour, je souhaite obtenir des informations sur l'UNEBGOH.");

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href={`https://wa.me/${whatsappNumber}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        aria-label="Contactez-nous sur WhatsApp"
      >
        {/* Tooltip */}
        {showTooltip && (
          <div className="absolute right-full mr-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap shadow-lg">
            Contactez-nous sur WhatsApp
            <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-gray-900 rotate-45" />
          </div>
        )}

        {/* Button with pulse animation */}
        <div className="relative">
          {/* Pulse effect */}
          <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75" />
          
          {/* Button */}
          <div className="relative flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-lg transition-all duration-300 hover:scale-110">
            <MessageCircle className="h-7 w-7 text-white" />
          </div>
        </div>
      </a>
    </div>
  );
};

export default WhatsAppButton;
