// Karma configuration file, see link for more information
// https://karma-runner.github.io/1.0/config/configuration-file.html

// Prints the seed of the run, which no installed Karma reporter does.
function SeedReporter(baseReporterDecorator) {
  baseReporterDecorator(this);
  this.onBrowserComplete = (browser, result) => {
    this.write(`Random seed: ${result.order?.seed}\n`);
  };
}
SeedReporter.$inject = ["baseReporterDecorator"];

// Everything but the pure logic, for the coverage floor. karma-coverage matches
// paths relative to Karma's base path, which Angular puts in a folder under
// `dist/`, and `**` never crosses `..`: so each number of `../` is spelled out.
// A pattern that matches no file passes silently: after changing it, or Angular,
// raise the floor to 100 and see that the run fails.
const NOT_PURE_LOGIC = `!${"{,../}".repeat(8)}src/app/core/utils/**`;

module.exports = function (config) {
  config.set({
    basePath: "",
    frameworks: ["jasmine"],
    plugins: [
      require("karma-jasmine"),
      require("karma-chrome-launcher"),
      require("karma-jasmine-html-reporter"),
      require("karma-coverage"),
      { "reporter:seed": ["type", SeedReporter] },
    ],
    client: {
      // Keeps what tests log out of the terminal; the browser still shows it.
      captureConsole: false,
      jasmine: {
        // Random order shows state that leaks from one test into another.
        // To replay a run, set `seed` here to the number it printed.
        // Options: https://jasmine.github.io/api/edge/Configuration.html
        random: true,
      },
    },
    jasmineHtmlReporter: {
      suppressAll: true, // removes the duplicated traces
    },
    coverageReporter: {
      dir: require("path").join(__dirname, "./coverage/angular-site"),
      subdir: ".",
      reporters: [{ type: "html" }, { type: "text-summary" }],
      // The coverage floor of the pure logic, taken as a whole; nothing else
      // counts. Raised by hand, in the feature that raises coverage, and never
      // lowered without a reason given to the developer.
      check: {
        global: { lines: 99, excludes: [NOT_PURE_LOGIC] },
      },
    },
    reporters: ["progress", "kjhtml", "seed"],
    browsers: ["Chrome"],
    restartOnFileChange: true,
  });
};
