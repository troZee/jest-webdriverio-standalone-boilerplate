import { expect } from "expect-webdriverio";
import { test } from "@jest/globals";

import VisualService from "@wdio/visual-service";
import { config } from "../wdio.conf.js";

const visualService = new VisualService(
  {
    autoSaveBaseline: true,
  },
  {},
  config,
);

test("WebdriverIO test 1", async () => {
  await visualService.remoteSetup(globalThis.chrome);
  // Navigate to website
  const navigationStart = Date.now();
  await chrome.url("https://webdriver.io");
  const navigationDuration = Date.now() - navigationStart;
  console.log(`⏱️  Navigation took: ${navigationDuration}ms`);

  // Check title
  const titleCheckStart = Date.now();
  await expect(chrome).toHaveTitle("WebdriverIO", { containing: true });
  const titleCheckDuration = Date.now() - titleCheckStart;
  console.log(`⏱️  Title check took: ${titleCheckDuration}ms`);

  const result = await chrome.checkScreen(`home-${navigationStart}`);
  // @ts-ignore
  console.log(`Result ${result} % mismatch`);
});
