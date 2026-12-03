import { ImageResponse } from "next/og";

export const alt =
  "BASSOO Siargao Coffee Bar · Specialty Cafe by Day, Cocktails & Cigars by Night";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 76px",
          background:
            "linear-gradient(135deg, #2A0B0B 0%, #4A1212 52%, #180E0C 100%)",
          color: "#F7F3EC",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#D48C2E",
          }}
        >
          <span>GENERAL LUNA · SIARGAO ISLAND</span>
          <span>2ND FLOOR · TOURISM ROAD</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 92,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#F7F3EC",
            }}
          >
            BASSOO
          </div>
          <div
            style={{
              marginTop: 14,
              fontSize: 38,
              fontStyle: "italic",
              color: "#E4A853",
            }}
          >
            Specialty Cafe by Day · Cocktails, Steaks &amp; Cigars by Night
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(247, 243, 236, 0.22)",
            paddingTop: 24,
            fontSize: 18,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(247, 243, 236, 0.8)",
          }}
        >
          <span>TUE–SUN · 9:00 AM – 2:00 AM</span>
          <span>HAPPY HOURS 4–8 PM · BUY 1 TAKE 1</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
