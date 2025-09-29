// src/components/Sidebar.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardPopup from "./popups/DashboardPopup";
import MyCoursesPopup from "./popups/MyCoursesPopup";
import CatalogPopup from "./popups/CatalogPopup";
import TermDeckPopup from "./popups/TermDeckPopup";
import SocialPopup from "./popups/SocialPopup";

const Sidebar = () => {
  const navigate = useNavigate();
  const [popup, setPopup] = useState(null);

  const handleClick = (option) => {
    // 👉 Change this to navigate("/route") if you prefer full pages
    setPopup(option);
  };

  const closePopup = () => setPopup(null);

  return (
    <div className="sidebar bg-blue-900 text-white w-64 p-5 flex flex-col gap-4">
      <h2 className="text-xl font-bold mb-4">Skill India</h2>

      <button onClick={() => handleClick("dashboard")} className="hover:underline text-left">
        📊 Dashboard
      </button>
      <button onClick={() => handleClick("courses")} className="hover:underline text-left">
        📘 My Courses
      </button>
      <button onClick={() => handleClick("catalog")} className="hover:underline text-left">
        📂 Course Catalog
      </button>
      <button onClick={() => handleClick("termdeck")} className="hover:underline text-left">
        📝 My Term Deck
      </button>
      <button onClick={() => handleClick("social")} className="hover:underline text-left">
        👥 Social/Peer Rooms
      </button>

      {/* Popups */}
      {popup === "dashboard" && <DashboardPopup onClose={closePopup} />}
      {popup === "courses" && <MyCoursesPopup onClose={closePopup} />}
      {popup === "catalog" && <CatalogPopup onClose={closePopup} />}
      {popup === "termdeck" && <TermDeckPopup onClose={closePopup} />}
      {popup === "social" && <SocialPopup onClose={closePopup} />}
    </div>
  );
};

export default Sidebar;
