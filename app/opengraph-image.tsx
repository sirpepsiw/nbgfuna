import { ImageResponse } from "next/og";

export const alt = "Funa NBG Digital — Menos ruido. Más señal.";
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
          backgroundColor: "#050607",
          padding: "64px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "repeating-linear-gradient(115deg, transparent 0px, transparent 82px, rgba(215,255,0,0.09) 82px, rgba(215,255,0,0.09) 83px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "-160px",
            top: "-180px",
            width: "620px",
            height: "620px",
            borderRadius: "9999px",
            background: "radial-gradient(circle, rgba(215,255,0,0.28), rgba(215,255,0,0) 68%)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: "18px", position: "relative" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              border: "1px solid rgba(215,255,0,0.6)",
              borderRadius: "8px",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              gap: "5px",
              padding: "10px",
            }}
          >
            <div style={{ width: "6px", height: "14px", background: "#D7FF00", display: "flex" }} />
            <div style={{ width: "6px", height: "26px", background: "#D7FF00", display: "flex" }} />
            <div style={{ width: "6px", height: "19px", background: "#D7FF00", display: "flex" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#FFFFFF", fontSize: "22px", fontWeight: 800, letterSpacing: "2px" }}>
              FUNA NBG
            </span>
            <span style={{ color: "#D7FF00", fontSize: "13px", fontWeight: 700, letterSpacing: "7px" }}>
              DIGITAL
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
          <span
            style={{
              color: "#D7FF00",
              fontSize: "16px",
              fontWeight: 800,
              letterSpacing: "5px",
            }}
          >
            CONTENIDO · PAID · BRANDING · DATOS
          </span>
          <span
            style={{
              color: "#FFFFFF",
              fontSize: "104px",
              fontWeight: 900,
              lineHeight: 0.92,
              letterSpacing: "-2px",
              marginTop: "18px",
            }}
          >
            MENOS RUIDO.
          </span>
          <span
            style={{
              color: "#D7FF00",
              fontSize: "104px",
              fontWeight: 900,
              lineHeight: 0.92,
              letterSpacing: "-2px",
            }}
          >
            MÁS SEÑAL.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "22px",
            position: "relative",
          }}
        >
          <span style={{ color: "#9CA3A0", fontSize: "18px" }}>
            Crecimiento real en redes
          </span>
          <span style={{ color: "#9CA3A0", fontSize: "18px" }}>funanbg.digital</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
