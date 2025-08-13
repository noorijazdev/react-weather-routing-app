import React from "react";
import { Link } from "react-router-dom";

export default function Unavailable() {
  return (
    <div
      style={{
        background: "linear-gradient(to bottom, blue, purple, darkblue)",
        height: "100vh",
        width: "100vw", // ✅ full width
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        flexDirection: "column",
        textAlign: "center",
        boxSizing: "border-box",
        padding: "20px",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>
        This country's forecasting is currently unavailable
      </h1>
      <Link to="/" style={{ color: "lightblue", fontSize: "1rem" }}>
        Go Back
      </Link>
    </div>
  );
}
