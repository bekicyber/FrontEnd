import { defineConfig } from "vite";
import react from "@vitejs/plugin-react"; // Make sure this is here!
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
