import { ImageResponse } from "next/og";

export const alt =
  "RecoverIQ — one case, one trail, full visibility. Debt collections for banks and NBFCs.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0B1B3A 0%, #132A55 62%, #1E3C73 100%)",
          color: "#EAF0FC",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "linear-gradient(135deg, #0A7E72, #00A878)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            R
          </div>
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: -1 }}>RecoverIQ</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2.6,
              maxWidth: 900,
            }}
          >
            Recover more. Prove every step.
          </div>
          <div style={{ fontSize: 28, color: "#A9B8D6", maxWidth: 850, lineHeight: 1.4 }}>
            One case per loan, RBI classification by rule, and payments confirmed only by the
            gateway.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(220,231,253,0.2)",
            paddingTop: 26,
            fontSize: 22,
            color: "#A9B8D6",
          }}
        >
          <div>One case. One trail. Full visibility.</div>
          <div style={{ color: "#DCE7FD" }}>For banks and NBFCs in India</div>
        </div>
      </div>
    ),
    size
  );
}
