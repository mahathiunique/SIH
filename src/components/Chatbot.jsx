// src/components/VoiceAssistant.jsx
import React, { useState } from "react";
import Chatbot from "./Chatbot";
import { MessageCircle } from "lucide-react";

export default function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Chat Icon */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 flex items-center justify-center"
      >
        <MessageCircle size={24} />
      </button>

      {/* Chatbot Popup */}
      {isOpen && <Chatbot onClose={() => setIsOpen(false)} />}
    </>
  );
}
