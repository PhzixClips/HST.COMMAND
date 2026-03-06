import React, { useState } from "react";
import Home from "./pages/Home.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Upload from "./pages/Upload.jsx";
import "./App.css";

const pages = {
  home: Home,
  dashboard: Dashboard,
  upload: Upload,
};

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const Page = pages[currentPage];

  return (
    <div className="app">
      <nav className="nav">
        <span className="logo">HST Command</span>
        <div className="nav-links">
          {Object.keys(pages).map((key) => (
            <button
              key={key}
              className={`nav-btn ${currentPage === key ? "active" : ""}`}
              onClick={() => setCurrentPage(key)}
            >
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>
      </nav>
      <main className="main">
        <Page />
      </main>
    </div>
  );
}
