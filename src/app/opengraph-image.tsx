import { ImageResponse } from "next/og";

export const alt = "Turn ad spend into paying customers with Asmat Ullah.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          background: "#eaeae7",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 32,
          }}
        >
          <svg width="40" height="34" viewBox="0 0 40 34" fill="#111210">
            <path d="M0 33 15 1h10L10 33H0ZM17.3 28 26.8 7.8 39 33H28.3l-2.2-5Z" />
          </svg>
          <span style={{ color: "#111210", fontSize: 26, fontWeight: 600 }}>
            Marketing with Asmat
          </span>
        </div>
        <div
          style={{
            fontSize: 82,
            fontWeight: 700,
            color: "#111210",
            lineHeight: 1.15,
            maxWidth: 980,
            letterSpacing: "-0.02em",
          }}
        >
          Turn ad spend into paying customers.
        </div>
        <div
          style={{
            fontSize: 28,
            fontWeight: 500,
            color: "#565751",
            marginTop: 16,
            maxWidth: 800,
            lineHeight: 1.3,
          }}
        >
          Meta and Google Ads for US eCommerce and service businesses
        </div>
        <div
          style={{
            display: "flex",
            gap: 32,
            marginTop: 48,
          }}
        >
          {["$20M+ ad spend", "8+ years", "Top Rated Plus"].map((stat) => (
            <div
              key={stat}
              style={{
                padding: "12px 24px",
                borderRadius: 999,
                background: "#111210",
                color: "#eaeae7",
                fontSize: 22,
              }}
            >
              {stat}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
