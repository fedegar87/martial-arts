import { ImageResponse } from "next/og";

export const alt =
  "Skill Practice — Il quaderno tecnico digitale della tua scuola di Kung Fu";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#0a0908",
          backgroundImage:
            "radial-gradient(circle at 22% 18%, rgba(204,167,75,0.22), transparent 55%), radial-gradient(circle at 84% 78%, rgba(204,167,75,0.14), transparent 50%)",
          color: "#eee7dc",
          padding: "56px 64px",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "640px",
            gap: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "16px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#cca74b",
              fontFamily: "sans-serif",
              fontWeight: 700,
            }}
          >
            <div
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "6px",
                border: "1.5px solid #cca74b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "15px",
                fontFamily: "Georgia, serif",
              }}
            >
              S
            </div>
            SKILL PRACTICE
          </div>

          <div
            style={{
              fontSize: "62px",
              lineHeight: 1.06,
              fontWeight: 600,
              color: "#eee7dc",
            }}
          >
            Il quaderno tecnico digitale della tua scuola.
          </div>

          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#a39686",
            }}
          >
            Programmi per grado, video di riferimento e pratica quotidiana
            guidata per il Kung Fu tradizionale.
          </div>

          <div
            style={{
              display: "flex",
              gap: "12px",
              marginTop: "10px",
              fontFamily: "sans-serif",
              fontSize: "14px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                padding: "10px 16px",
                borderRadius: "6px",
                background: "rgba(204,167,75,0.14)",
                border: "1px solid rgba(204,167,75,0.45)",
                color: "#cca74b",
              }}
            >
              Solo su invito
            </div>
            <div
              style={{
                padding: "10px 16px",
                borderRadius: "6px",
                background: "rgba(238,231,220,0.05)",
                border: "1px solid rgba(238,231,220,0.14)",
                color: "#d0c4b2",
              }}
            >
              PWA iOS &amp; Android
            </div>
          </div>
        </div>

        <div
          style={{
            width: "350px",
            height: "495px",
            borderRadius: "30px",
            background: "#141312",
            border: "1.5px solid rgba(204,167,75,0.34)",
            boxShadow: "0 24px 60px rgba(0,0,0,0.7)",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: "sans-serif",
              fontSize: "12px",
              letterSpacing: "0.14em",
              color: "#a39686",
              textTransform: "uppercase",
            }}
          >
            <span>OGGI · ESAME 6° CHI</span>
            <span style={{ color: "#cca74b" }}>2 / 3</span>
          </div>

          <div
            style={{
              borderRadius: "12px",
              background: "#1a1816",
              border: "1px solid rgba(204,167,75,0.42)",
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: "24px", color: "#eee7dc" }}>
                Lien Pu Ch&apos;uan
              </span>
              <span
                style={{
                  fontFamily: "sans-serif",
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                  color: "#cca74b",
                  border: "1px solid rgba(204,167,75,0.5)",
                  padding: "3px 8px",
                  borderRadius: "4px",
                }}
              >
                FOCUS
              </span>
            </div>
            <span style={{ fontSize: "15px", color: "#a39686" }}>
              Nota del maestro: mantenere la linea centrale nei cambi di guardia.
            </span>
            <div
              style={{
                marginTop: "6px",
                padding: "9px 14px",
                borderRadius: "6px",
                background: "#cca74b",
                color: "#0a0908",
                fontFamily: "sans-serif",
                fontWeight: 700,
                fontSize: "13px",
                textAlign: "center",
              }}
            >
              +1 RIPETIZIONE (2 / 3)
            </div>
          </div>

          <div
            style={{
              borderRadius: "12px",
              background: "rgba(46,168,105,0.06)",
              border: "1px solid rgba(46,168,105,0.45)",
              padding: "14px 16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <span style={{ fontSize: "20px", color: "#eee7dc" }}>
                Chi Pen Kung
              </span>
              <span style={{ fontSize: "13px", color: "#a39686" }}>
                Fondamentali · Mantenimento
              </span>
            </div>
            <span
              style={{
                fontFamily: "sans-serif",
                fontSize: "12px",
                color: "#2ea869",
                fontWeight: 700,
              }}
            >
              FATTO
            </span>
          </div>

          <div
            style={{
              marginTop: "auto",
              borderRadius: "10px",
              background: "#060505",
              border: "1px solid rgba(238,231,220,0.1)",
              padding: "12px 14px",
              display: "flex",
              justifyContent: "space-between",
              fontFamily: "sans-serif",
              fontSize: "12px",
              color: "#a39686",
            }}
          >
            <span>Ciclo attivo</span>
            <span style={{ color: "#cca74b", fontWeight: 700 }}>
              10 / 12 sessioni
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
