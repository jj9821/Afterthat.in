import { ImageResponse } from "next/og";

export function createBrandIconResponse(size: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A0A0A",
        }}
      >
        <svg viewBox="0 0 96 96" width={size} height={size} fill="none">
          <rect width="96" height="96" fill="#0A0A0A" />
          <path
            d="M10 22V10H22M74 10H86V22M86 74V86H74M22 86H10V74"
            stroke="#F20D18"
            strokeWidth="3.5"
            strokeLinecap="square"
          />
          <path
            d="M18 70L31 26H39L52 70H43.5L40.8 59.5H29.2L26.5 70H18ZM31.2 52.5H38.8L35 37.5L31.2 52.5Z"
            fill="#FFFFFF"
          />
          <path d="M49 26H78V34H67.5V70H59.5V34H49V26Z" fill="#FFFFFF" />
          <rect x="59.5" y="26" width="18.5" height="8" fill="#F20D18" />
        </svg>
      </div>
    ),
    { width: size, height: size }
  );
}
