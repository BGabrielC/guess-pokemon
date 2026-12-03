import { ImageResponse } from "next/og";

export const runtime = "nodejs";

const SIZE = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: "64px",
        background: "linear-gradient(135deg, #0b1020 0%, #1a1440 100%)",
        color: "white",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "150px",
          height: "150px",
          borderRadius: "999px",
          background: "#3b5bdb",
          fontSize: "90px",
          fontWeight: 700,
          marginBottom: "32px",
        }}
      >
        ?
      </div>
      <span style={{ fontSize: "64px", fontWeight: 700, textAlign: "center" }}>
        Guess the Pokémon
      </span>
      <span style={{ fontSize: "28px", opacity: 0.65, marginTop: "16px" }}>
        Guess the silhouette · Classic and daily challenge
      </span>
    </div>,
    SIZE,
  );
}
