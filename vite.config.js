import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [react(), tailwindcss()],
    build: {
        rollupOptions: {
            output: {
                // Keep the Firebase SDK in its own cacheable chunk.
                manualChunks: {
                    firebase: ["firebase/app", "firebase/firestore"],
                },
            },
        },
    },
});
