import type { MetadataRoute } from "next";
import { person } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${person.name} — Portfolio`,
    short_name: "Okasha",
    description: "Full-stack web developer portfolio",
    start_url: "/",
    display: "standalone",
    background_color: "#ece8df",
    theme_color: "#ece8df",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
