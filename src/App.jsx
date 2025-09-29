// src/App.jsx
import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import ContinueLearning from "./components/ContinueLearning";
import AccessibilityPanel from "./components/AccessibilityPanel";
import VoiceAssistant from "./components/VoiceAssistant";
import Header from "./components/Header";
import LanguageContext from "./context/LanguageContext";

// ✅ Popup imports
import DashboardPopup from "./components/popups/DashboardPopup";
import MyCoursesPopup from "./components/popups/MyCoursesPopup";
import CatalogPopup from "./components/popups/CatalogPopup";
import TermDeckPopup from "./components/popups/TermDeckPopup";
import SocialPopup from "./components/popups/SocialPopup";

export default function App() {
  const [selectedLang, setSelectedLang] = useState("English");
  const [popup, setPopup] = useState(null); // ✅ state to manage which popup is open

  const closePopup = () => setPopup(null);

  return (
    <LanguageContext.Provider value={{ selectedLang, setSelectedLang }}>
      <div className="flex min-h-screen">
        {/* Sidebar with popup trigger */}
        <Sidebar setPopup={setPopup} />

        {/* Main */}
        <main className="flex-1 bg-gray-100 p-6 relative">
          {/* Header */}
          <Header />

          <div className="grid grid-cols-3 gap-6 mt-6">
            <div className="col-span-2">
              <ContinueLearning />
            </div>
            <div>
              <AccessibilityPanel />
            </div>
          </div>

          {/* ✅ Render Popups */}
          {popup === "dashboard" && <DashboardPopup onClose={closePopup} />}
          {popup === "courses" && <MyCoursesPopup onClose={closePopup} />}
          {popup === "catalog" && <CatalogPopup onClose={closePopup} />}
          {popup === "termdeck" && <TermDeckPopup onClose={closePopup} />}
          {popup === "social" && <SocialPopup onClose={closePopup} />}
        </main>

        {/* Voice Assistant button */}
        <VoiceAssistant />
      </div>
    </LanguageContext.Provider>
  );
}
