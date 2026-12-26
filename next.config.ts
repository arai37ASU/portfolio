import type { NextConfig } from "next";
import { basePath } from "./src/lib/path";

// The site is plain static files, so there is no server to run or maintain.
// Static output can't use the image optimizer, so images are sized before they go in public/.
const config: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default config;
