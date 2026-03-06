import React from "react";

export default function Home() {
  return (
    <div>
      <h1 className="page-title">Welcome to HST Command</h1>
      <div className="card">
        <h3 style={{ marginBottom: "0.75rem", color: "#fff" }}>Getting Started</h3>
        <p style={{ color: "#aaa", lineHeight: 1.6 }}>
          Use the navigation above to switch between pages. Upload Excel files on
          the <strong>Upload</strong> page or view your data on the{" "}
          <strong>Dashboard</strong>.
        </p>
      </div>
    </div>
  );
}
