import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Carrington RUFC",
    short_name: "Carrington",
    description: "Carrington RUFC, the Pigs: grassroots rugby union in Carrington, Greater Manchester.",
    start_url: "/",
    display: "standalone",
    background_color: "#12203a",
    theme_color: "#12203a",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
