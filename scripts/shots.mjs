import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { chromium } from "playwright";
import { createServer } from "vite";

const server = await createServer({
  server: { host: "127.0.0.1", port: 5173 },
});
await server.listen();
try {
  const browser = await chromium.launch({
    executablePath:
      existsSync(chromium.executablePath()) || !existsSync("/usr/bin/chromium")
        ? undefined
        : "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const url = server.resolvedUrls.local[0];
    async function open(query = "") {
      await page.goto(url + query);
      await page.waitForSelector('[data-ready="true"]');
      assert.equal(
        await page.locator("#debug").isVisible(),
        query === "?debug=1",
      );
    }
    await open();
    const screen = page.locator("#screen");
    for (const [width, height] of [
      [1920, 1080],
      [1280, 720],
      [1280, 960],
      [1600, 720],
    ]) {
      await page.setViewportSize({ width, height });
      const scale = Math.min(width / 1920, height / 1080);
      await page.waitForFunction(
        (expected) =>
          globalThis.document.querySelector("#screen").getBoundingClientRect()
            .width === expected,
        1920 * scale,
      );
      const box = await screen.boundingBox();
      assert.deepEqual(box, {
        x: (width - 1920 * scale) / 2,
        y: (height - 1080 * scale) / 2,
        width: 1920 * scale,
        height: 1080 * scale,
      });
      const [top, left, casino, slots, news] = await page
        .locator("header,#panel,#scenes h2,footer")
        .evaluateAll((elements) =>
          elements.map((el) => el.getBoundingClientRect().toJSON()),
        );
      assert.ok(
        top.bottom < left.top &&
          left.right < casino.left &&
          casino.bottom < slots.top &&
          slots.bottom < news.top,
      );
      assert.equal(await page.locator(".tabs button").count(), 3);
      if (box.width === width && box.height === height) {
        await page.screenshot({
          path: `artifacts/screenshots/${width}x${height}.png`,
        });
      }
    }
    await page.setViewportSize({ width: 1280, height: 720 });
    await open("?debug=0");
    await open("?debug=1");
    await page.screenshot({ path: "artifacts/screenshots/debug.png" });
    const balance = page.locator("#money");
    const save = page.locator("#save");
    assert.equal(await page.locator("#rate").textContent(), "0");
    await page.click("#thousand");
    await page.reload();
    await page.waitForSelector('[data-ready="true"]');
    assert.equal(await balance.textContent(), "1.000");
    await page.click("#en");
    assert.equal(await balance.textContent(), "1,000");
    await page.click("#million");
    await page.click("#multiply");
    assert.equal(await balance.textContent(), "10.01M");
    await page.click('[data-speed="100"]');
    await page.click("#export");
    const backup = await save.inputValue();
    assert.equal(JSON.parse(backup).money, 10010000);
    await page.screenshot({ path: "artifacts/screenshots/english.png" });

    page.on("dialog", (dialog) => dialog.accept());
    await page.click("#erase");
    assert.equal(await balance.textContent(), "0");
    await save.fill(backup);
    await page.click("#import");
    assert.equal(await balance.textContent(), "10.01M");
    await save.fill('{"version":999}');
    await page.click("#import");
    assert.equal(await balance.textContent(), "10.01M");
    await open();
    assert.equal(await balance.textContent(), "10.01M");
    assert.equal(await page.locator("html").getAttribute("lang"), "en");

    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
} finally {
  await server.close();
}
