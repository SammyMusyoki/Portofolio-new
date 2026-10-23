// Next.js 16 builds with Turbopack, so velite runs here instead of as a webpack plugin.
// `next dev` loads this file in a child process whose argv has no "dev", so check NODE_ENV too.
const isDev = process.argv.includes("dev") || process.env.NODE_ENV === "development";
const isBuild = process.argv.includes("build");

if (!process.env.VELITE_STARTED && (isDev || isBuild)) {
  process.env.VELITE_STARTED = "1";
  const { build } = await import("velite");
  await build({ watch: isDev, clean: !isDev });
}

/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Don't let `next dev` write an AGENTS.md into the repo.
  agentRules: false,
};

export default nextConfig;
