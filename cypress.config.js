const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild");
const fs = require("fs-extra");
const path = require("path");

async function setupNodeEvents(on, config) {
  await addCucumberPreprocessorPlugin(on, config);

  on(
    "file:preprocessor",
    createBundler({
      plugins: [createEsbuildPlugin(config)],
    })
  );

  on("after:run", async () => {
    const jsonFolder = "cypress/reports/cucumber-json";
    const jsonFile = path.join(jsonFolder, "cucumber-report.json");

    if (!fs.existsSync(jsonFolder)) {
      fs.mkdirSync(jsonFolder, { recursive: true });
    }

    // Convert Badeball cucumber messages to JSON (if generated)
    const ndjsonFile = path.join(".cucumber", "messages.ndjson");
    if (fs.existsSync(ndjsonFile)) {
      const cucumber = require("@badeball/cypress-cucumber-preprocessor/formatter");
      await cucumber.writeJsonReport({
        input: ndjsonFile,
        output: jsonFile,
      });
      console.log("✅ JSON report written to:", jsonFile);
    } else {
      console.warn("⚠️ No messages.ndjson found. Did your Cucumber tests run?");
    }
  });

  return config;
}

module.exports = defineConfig({
  projectId: '5bzcs5',
  e2e: {
    setupNodeEvents,
    specPattern: "cypress/e2e/**/*.feature",
    baseUrl: "https://www.saucedemo.com",
    chromeWebSecurity: false,
  },
});
