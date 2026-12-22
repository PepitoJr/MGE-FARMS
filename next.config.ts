import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Retire les console.* du code client et serveur en production (sauf les erreurs).
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error"] } : false,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  // Un yarn.lock existe dans le dossier parent : on fixe la racine du projet ici.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
