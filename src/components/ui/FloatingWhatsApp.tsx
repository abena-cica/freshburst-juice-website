"use client";

import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  const phoneNumber = "233534020740";;

  const message =
    "Hello FreshBurst Juices! 🍹 I would like to make an order.";

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
    >

      <div className="bg-green-500 hover:bg-green-600 transition-all duration-300 shadow-2xl rounded-full p-5 animate-bounce">

        <MessageCircle className="text-white" size={32} />

      </div>

    </a>
  );
}