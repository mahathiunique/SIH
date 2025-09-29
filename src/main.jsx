import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import CourseDetail from "./components/CourseDetail";
import Login from "./components/Login";
import Chatbot from "./components/Chatbot"; // ✅ import
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/course/:id" element={<CourseDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/chatbot" element={<Chatbot />} /> {/* ✅ new route */}
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
