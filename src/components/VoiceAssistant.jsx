import React, { useState } from "react";
import Chatbot from "./Chatbot";

export default function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Chat Icon */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700"
      >
        💬
      </button>

      {/* Chatbot Popup */}
      {isOpen && <Chatbot onClose={() => setIsOpen(false)} />}
    </>
  );
}
