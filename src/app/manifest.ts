import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lexora",
    short_name: "Lexora",
    description:
      "Удобное приложение для изучения иностранных слов и регулярного повторения.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f5f7",
    theme_color: "#07132f",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
