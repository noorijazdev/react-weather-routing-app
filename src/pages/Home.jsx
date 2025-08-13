import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const [country, setCountry] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    const name = country.trim().toLowerCase();
    if (name === "pakistan" || name === "america" || name === "russia") {
      navigate(`/country/${name}`);
    } else {
      navigate("/unavailable");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw", // ✅ full width
        background: "linear-gradient(to bottom, blue, purple, darkblue)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "12px",
          textAlign: "center",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.3)",
          minWidth: "300px",
        }}
      >
        <h1 style={{ color: "darkblue", marginBottom: "20px" }}>
          WEATHER FORECASTING
        </h1>
        <div style={{ display: "flex" }}>
          <input
            type="text"
            placeholder="Enter country name"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            style={{
              padding: "10px",
              border: "2px solid darkblue",
              borderRadius: "4px 0 0 4px",
              outline: "none",
              width: "200px",
            }}
          />
          <button
            onClick={handleSubmit}
            style={{
              background: "darkblue",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "0 4px 4px 0",
              cursor: "pointer",
            }}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
