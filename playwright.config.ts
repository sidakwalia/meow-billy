import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3108";
export default defineConfig({
  testDir: "./tests",
  use: { baseURL, channel: "chrome" },
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p 3108",
    url: baseURL,
    reuseExistingServer: true,
  },
});
