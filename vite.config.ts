  /// <reference types="vitest/config" />
  import { defineConfig } from "vite";
  import viteReact from "@vitejs/plugin-react";
  import { tanstackStart } from "@tanstack/react-start/plugin/vite";
  import contentCollections from "@content-collections/vite";
  import { playwright } from "@vitest/browser-playwright";

  export default defineConfig({
    plugins: [
      contentCollections(),
      tanstackStart(),
      viteReact(),
    ],
    test: {
      browser: {
        provider: playwright(),
        enabled: true,
        headless: true,
        instances: [{ browser: "chromium" }],
      },
    },
  });
