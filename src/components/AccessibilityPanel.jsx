import React from "react";

export default function AccessibilityPanel() {
  return (
    <aside className="bg-white shadow p-4 rounded-lg w-72">
      <h3 className="font-bold mb-3">Accessibility Features</h3>
      <div className="flex items-center justify-between mb-2">
        <span>Low-Bandwidth Voice:</span>
        <input type="checkbox" checked readOnly className="w-5 h-5" />
      </div>
      <div className="flex items-center justify-between mb-4">
        <span>Screen Reader:</span>
        <input type="checkbox" checked readOnly className="w-5 h-5" />
      </div>
      <button className="bg-blue-500 text-white px-3 py-1 rounded mb-3">
        Download Offline Pack
      </button>
      <div className="p-2 bg-orange-200 rounded">
        <p className="font-bold">மின்சாரம்</p>
        <p className="text-sm">Electricity</p>
      </div>
    </aside>
  );
}
