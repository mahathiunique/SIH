import React from "react";
import LanguageSelector from "./LanguageSelector";
import LoginIcon from "./LoginIcon";

export default function Header() {
  return (
    <header className="flex justify-between items-center bg-blue-600 text-white px-6 py-4 rounded-lg shadow">
      <h1 className="text-xl font-bold">MicroSparks</h1>
      <div className="flex items-center gap-4">
        <LanguageSelector />
        <LoginIcon />
      </div>
    </header>
  );
}
