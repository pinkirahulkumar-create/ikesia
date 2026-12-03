import type { NextConfig } from "next";

const exportTarget = process.env.EXPORT_TARGET;
const isStaticExport =
  exportTarget === "preview" || exportTarget === "root" || exportTarget === "gh-pages";
const basePath =
  exportTarget === "preview"
    ? "/preview"
    : exportTarget === "gh-pages"
      ? "/ikesia"
      : "";

const nextConfig: NextConfig = isStaticExport
  ? {
      output: "export",
      basePath: basePath || undefined,
      trailingSlash: true,
      images: {
        unoptimized: true,
      },
      env: {
        NEXT_PUBLIC_BASE_PATH: basePath,
      },
    }
  : {
      cacheComponents: true,
      partialPrefetching: true,
      env: {
        NEXT_PUBLIC_BASE_PATH: "",
      },
      turbopack: {
        rules: {
          "*.css": {
            loaders: ["@tailwindcss/turbopack"],
            as: "*.css",
          },
        },
      },
    };

export default nextConfig;
