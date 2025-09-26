import React, { useContext } from "react";
import LanguageContext from "../context/LanguageContext";
import translations from "../i18n/translations";

export default function Sidebar() {
  const { selectedLang } = useContext(LanguageContext);
  const t = translations[selectedLang] || translations.English;

  return (
    <aside className="w-64 bg-blue-900 text-white min-h-screen p-4">
      <h2 className="text-xl font-bold mb-6">{t.brand}</h2>
      <ul className="space-y-4">
        <li><a href="#" className="hover:text-yellow-300">{t.dashboard}</a></li>
        <li><a href="#" className="hover:text-yellow-300">{t.myCourses}</a></li>
        <li><a href="#" className="hover:text-yellow-300">{t.catalog}</a></li>
        <li><a href="#" className="hover:text-yellow-300">{t.termDeck}</a></li>
        <li><a href="#" className="hover:text-yellow-300">{t.peer}</a></li>
      </ul>
    </aside>
  );
}
