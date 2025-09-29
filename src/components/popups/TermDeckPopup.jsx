import React, { useState } from "react";

const sampleCards = [
  { term: "Voltage", def: "The electrical potential difference between two points." },
  { term: "Circuit", def: "A closed path that allows current to flow." },
  { term: "Resistance", def: "A measure of how much a material opposes the flow of current." },
];

const TermDeckPopup = ({ onClose }) => {
  const [index, setIndex] = useState(0);
  const [showDef, setShowDef] = useState(false);

  const card = sampleCards[index];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg w-2/3 shadow-lg relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-600 hover:text-black text-xl">✖</button>

        <h2 className="text-2xl font-bold mb-4">📝 My Term Deck</h2>

        <div className="flex items-center gap-6">
          <div className="flex-1">
            <div className="bg-gray-50 p-8 rounded-lg text-center">
              <div className="text-xl font-semibold mb-2">{card.term}</div>
              {showDef ? (
                <div className="text-gray-700">{card.def}</div>
              ) : (
                <div className="text-gray-400">Click "Show definition" to reveal</div>
              )}
            </div>

            <div className="flex justify-between mt-4">
              <button
                onClick={() => { setIndex((i) => Math.max(0, i - 1)); setShowDef(false); }}
                className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                disabled={index === 0}
              >
                ← Prev
              </button>

              <div className="flex gap-2">
                <button onClick={() => setShowDef((s) => !s)} className="px-4 py-2 bg-blue-600 text-white rounded">
                  {showDef ? "Hide definition" : "Show definition"}
                </button>
                <button onClick={() => setIndex((i) => Math.min(sampleCards.length - 1, i + 1))} className="px-4 py-2 bg-gray-200 rounded">
                  Next →
                </button>
              </div>
            </div>
          </div>

          <div className="w-48">
            <div className="text-sm text-gray-500 mb-2">Deck progress</div>
            <div className="bg-gray-200 h-3 rounded overflow-hidden">
              <div className="bg-green-600 h-3" style={{ width: `${((index + 1) / sampleCards.length) * 100}%` }} />
            </div>
            <div className="text-xs text-gray-500 mt-2">{index + 1} / {sampleCards.length}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermDeckPopup;
