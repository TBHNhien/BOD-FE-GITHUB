import type { MetadataRoute } from "next";
import { APP_METADATA } from "@/shared/config/app-metadata";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: APP_METADATA.name,
    short_name: APP_METADATA.name,
    description: APP_METADATA.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    icons: [
      {
        src: "/icon.png",
        sizes: "256x256",
        type: "image/png",
      },
    ],
  };
}
