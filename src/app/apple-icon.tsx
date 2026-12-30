import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#111210",
          borderRadius: 36,
        }}
      >
        <svg width="136" height="116" viewBox="0 0 40 34" fill="#eaeae7">
          <path d="M0 33 15 1h10L10 33H0ZM17.3 28 26.8 7.8 39 33H28.3l-2.2-5Z" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
