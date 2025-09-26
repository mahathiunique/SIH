import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import ContinueLearning from "./components/ContinueLearning";
import AccessibilityPanel from "./components/AccessibilityPanel";
import VoiceAssistant from "./components/VoiceAssistant";
import LanguageContext from "./context/LanguageContext";
import LanguageSelector from "./components/LanguageSelector";

export default function App() {
  const [selectedLang, setSelectedLang] = useState("English");

  return (
    <LanguageContext.Provider value={{ selectedLang, setSelectedLang }}>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Sidebar />

        {/* Main */}
        <main className="flex-1 bg-gray-100 p-6">
          <header className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-blue-700">Skill India Dashboard</h1>

            {/* LanguageSelector handles all 22 languages */}
            <LanguageSelector />

            {/* Login */}
            <button className="ml-4 bg-blue-600 text-white px-3 py-1 rounded">
              👤 Login
            </button>
          </header>

          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2">
              <ContinueLearning />
            </div>
            <div>
              <AccessibilityPanel />
            </div>
          </div>
        </main>

        <VoiceAssistant />
      </div>
    </LanguageContext.Provider>
  );
}
