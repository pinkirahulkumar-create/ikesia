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

const turbopackConfig: NextConfig["turbopack"] = {
  rules: {
    "*.css": {
      loaders: ["@tailwindcss/turbopack"],
      as: "*.css",
    },
  },
};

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
      turbopack: turbopackConfig,
    }
  : {
      allowedDevOrigins: ["192.168.29.118"],
      cacheComponents: true,
      partialPrefetching: true,
      env: {
        NEXT_PUBLIC_BASE_PATH: "",
      },
      turbopack: turbopackConfig,
    };

export default nextConfig;
