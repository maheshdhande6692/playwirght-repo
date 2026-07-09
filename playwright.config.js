// playwright.config.js
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',        // Folder where your tests live
  reporter: 'list',          // Simple console output
  use: {
    browserName: 'chromium', // Default browser
    headless: false,          // Run without opening a window
  },
});
