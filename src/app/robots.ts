
import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  if (process.env.NODE_ENV !== "production") {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/amvera-control-panel",
        "/api/",
        "/cart",
        "/checkout",
        "/account",
        "/order-success",
        "/search",
        "/track-order",
        "/login",
        "/register",
      ],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
