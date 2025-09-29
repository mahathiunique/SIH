import React from "react";
import { Link } from "react-router-dom";
import LanguageSelector from "./LanguageSelector";

export default function Header() {
  return (
    <header className="flex justify-between items-center bg-blue-600 text-white px-6 py-4">
      <h1 className="text-xl font-bold">MicroSparks</h1>
      <div className="flex items-center gap-4">
        <LanguageSelector />
        <Link
          to="/login"
          className="bg-white text-blue-600 px-3 py-1 rounded-full shadow hover:bg-gray-200"
        >
          👤 Login
        </Link>
      </div>
    </header>
  );
}
