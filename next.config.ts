import type { NextConfig } from "next";

const exportTarget = process.env.EXPORT_TARGET;
const isStaticExport = exportTarget === "gh-pages";
const basePath = isStaticExport ? "/ikesia" : "";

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
      basePath,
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
      cacheComponents: true,
      partialPrefetching: true,
      env: {
        NEXT_PUBLIC_BASE_PATH: "",
      },
      turbopack: turbopackConfig,
    };

export default nextConfig;
