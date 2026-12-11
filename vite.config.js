import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const THREE_CHUNK_KB = 1000;

export default defineConfig({
  plugins: [react()],
  build: { chunkSizeWarningLimit: THREE_CHUNK_KB },
  test: {
    environment: "node",
    include: ["tests/**/*.test.js"],
  },
});
