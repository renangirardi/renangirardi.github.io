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

module.exports = function (config) {
  config.set({
    basePath: "",
    frameworks: ["jasmine", "@angular-devkit/build-angular"],
    plugins: [
      require("karma-jasmine"),
      require("karma-chrome-launcher"),
      require("karma-jasmine-html-reporter"),
      require("karma-coverage"),
      require("@angular-devkit/build-angular/plugins/karma"),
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
    },
    reporters: ["progress", "kjhtml", "seed"],
    browsers: ["Chrome"],
    restartOnFileChange: true,
  });
};
