
import path from "node:path";

const args = [];
// const headless = !!process.env.HEADLESS;
const headless = true; // For demonstration purposes, set to true
if (headless) {
  args.push("--headless");
}

export const config: WebdriverIO.Config = {
  capabilities: {
    // @ts-ignore
    browserName: "chrome",
    "goog:chromeOptions": {
      args,
    },
  },
  waitforTimeout: 15000,
  logLevel: "silent" as const,
  services: [
    [
      "visual",
      {
        baselineFolder: path.join(process.cwd(), "tests", "baseline"),
        formatImageName: "{tag}-{logName}-{width}x{height}",
        screenshotPath: path.join(process.cwd(), "tmp"),
        savePerInstance: true,
      },
    ],
  ],
};
