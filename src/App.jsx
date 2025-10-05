import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import AccessibilityPanel from "./components/AccessibilityPanel";
import VoiceAssistant from "./components/VoiceAssistant";
import Header from "./components/Header";
import LanguageContext from "./context/LanguageContext";

// Pages
import Dashboard from "./pages/Dashboard";
import MyCourses from "./pages/MyCourses";
import Catalog from "./pages/Catalog";
import Profile from "./pages/Profile";

export default function App() {
  const [selectedLang, setSelectedLang] = useState("English");

  return (
    <LanguageContext.Provider value={{ selectedLang, setSelectedLang }}>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Sidebar />

        {/* Main content */}
        <main className="flex-1 flex flex-col bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-black text-white">
          {/* Header */}
          <Header />

          {/* Body: Left page content + Right panel */}
          <div className="flex flex-1 overflow-hidden">
            {/* Left / Page content */}
            <div className="flex-1 overflow-y-auto p-6">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/mycourses" element={<MyCourses />} />
                <Route path="/catalog" element={<Catalog />} />
                <Route path="/profile" element={<Profile />} />
              </Routes>
            </div>

            {/* Right panel */}
            <div className="w-72 flex-shrink-0 overflow-y-auto p-6">
              <AccessibilityPanel />
            </div>
          </div>

          {/* Voice Assistant */}
          <VoiceAssistant />
        </main>
      </div>
    </LanguageContext.Provider>
  );
}
