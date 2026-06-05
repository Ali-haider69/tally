// Ambient declarations for non-TS asset imports so editors don't flag
// side-effect imports like `import "./globals.css"`. (Next.js handles the
// actual loading at build time; this just satisfies the TypeScript server.)

declare module "*.css";
declare module "*.scss";
declare module "*.sass";
