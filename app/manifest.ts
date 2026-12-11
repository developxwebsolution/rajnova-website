import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
export default function manifest(): MetadataRoute.Manifest {
  return { name: site.name, short_name: site.short, description: site.tagline, start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#462338", icons: [{ src: "/apple-icon.png", sizes: "180x180", type: "image/png" }, { src: "/icon.png", sizes: "256x256", type: "image/png" }] };
}
