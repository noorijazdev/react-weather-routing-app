import React from "react";
import { useParams, Link } from "react-router-dom";

export default function Country() {
  const { name } = useParams();

  const paragraphs = {
    pakistan:
      "Pakistan has a varied climate, but generally experiences hot summers and cool to cold winters. The country lies in the temperate zone, and its climate is influenced by its diverse geography. Coastal areas and lowlands tend to be hot and dry, while the northern mountainous regions experience cooler temperatures and higher rainfall.",
    america:
      "The hottest regions are typically the Southwest and the Southeast, where temperatures can exceed 100°F (38°C). Coastal areas tend to enjoy slightly cooler temperatures due to the ocean influence.",
    russia:
      "Russia has a wide range of climates, from subarctic in Siberia to humid continental in much of European Russia, with long, cold winters and short, warm summers.",
  };

  return (
    <div
      style={{
        background: "linear-gradient(to bottom, blue, purple, darkblue)",
        height: "100vh",
        width: "100vw", // ✅ full screen width
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        color: "white",
        padding: "20px",
        boxSizing: "border-box",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          textTransform: "capitalize",
          fontSize: "2.5rem",
          marginBottom: "20px",
        }}
      >
        {name}
      </h1>
      <p
        style={{
          fontWeight: "bold",
          maxWidth: "900px",
          lineHeight: "1.6",
          fontSize: "1.1rem",
        }}
      >
        {paragraphs[name]}
      </p>
      <Link
        to="/"
        style={{ color: "lightblue", marginTop: "20px", fontSize: "1rem" }}
      >
        Go Back
      </Link>
    </div>
  );
}
