import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from 'fs';
// https://vite.dev/config/
export default defineConfig({
server: {
    https: {
      key: fs.readFileSync('certs/localhost+2-key.pem'),
      cert: fs.readFileSync('certs/localhost+2.pem'),
    },
    host: "127.0.0.1",
    port: 5173,
  },
  plugins: [react(), tailwindcss()],
  optimizeDeps: {
    include: ['@mui/lab',"react-tabs"],
  },
});

// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';

// export default defineConfig({
//   plugins: [react()],
//   css: {
//     postcss: {
//       plugins: [
//         require('tailwindcss')(),
//         require('autoprefixer')(),
//       ],
//     },
//   },
// });
