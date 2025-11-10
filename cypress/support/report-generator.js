const report = require("multiple-cucumber-html-reporter");

report.generate({
  jsonDir: "cypress/reports/cucumber-json",
  reportPath: "cypress/reports/html",
  metadata: {
    browser: {
      name: "chrome",
      version: "latest",
    },
    device: "Local Test Machine",
    platform: {
      name: "macOS",
      version: "14.0",
    },
  },
  customData: {
    title: "Cypress Cucumber Report",
    data: [
      { label: "Project", value: "Cypress Cucumber Framework" },
      { label: "Release", value: "1.0.0" },
      { label: "Execution Start Time", value: new Date().toLocaleString() },
    ],
  },
});
