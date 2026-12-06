import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AFTER THAT ENTERTAINMENT LLP",
    short_name: "AFTER THAT",
    description:
      "Independent creative, advertising, branding, AI video commercials, and technology agency across Kochi, Bangalore, and Ahmedabad.",
    start_url: "https://www.afterthat.in/",
    display: "standalone",
    background_color: "#0A0A0A",
    theme_color: "#0A0A0A",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "16x16 32x32 48x48",
        type: "image/x-icon",
      },
    ],
  };
}
