import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/traffic-analytics-React-website/",
  plugins: [react()],
});
