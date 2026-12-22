import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { mkdir } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const widths = [1440, 1024, 768, 430, 390, 375, 320];
const screenshotsDir = fileURLToPath(new URL("../../../artifacts/ui-rebuild/", import.meta.url));
let server;
let browser;
let errors = 0;

async function reservePort() {
  const socket = createServer();
  await new Promise((resolve, reject) => {
    socket.once("error", reject);
    socket.listen(0, "127.0.0.1", resolve);
  });
  const address = socket.address();
  if (!address || typeof address === "string") throw new Error("Could not reserve local port.");
  const port = address.port;
  await new Promise((resolve, reject) => socket.close(error => error ? reject(error) : resolve()));
  return port;
}

async function waitForServer(child, url) {
  const deadline = Date.now() + 60_000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error("Next.js dev server exited before readiness.");
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(1000) });
      if (response.ok) return;
    } catch {}
    await delay(500);
  }
  throw new Error("Next.js dev server readiness timed out.");
}

async function stopServer(child) {
  if (!child || child.exitCode !== null || child.signalCode !== null) return;
  const exited = new Promise(resolve => child.once("exit", resolve));
  child.kill("SIGTERM");
  await Promise.race([exited, delay(5000)]);
  if (child.exitCode === null && child.signalCode === null && process.platform === "win32" && child.pid) {
    const killer = spawn("taskkill.exe", ["/PID", String(child.pid), "/T", "/F"], { stdio: "ignore", windowsHide: true });
    await Promise.race([new Promise(resolve => killer.once("close", resolve)), delay(3000)]);
  }
}

try {
  await mkdir(screenshotsDir, { recursive: true });
  const port = await reservePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const nextCli = fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url));
  server = spawn(process.execPath, [nextCli, "dev", "--hostname", "127.0.0.1", "--port", String(port)], {
    cwd: fileURLToPath(new URL("../", import.meta.url)),
    env: process.env,
    stdio: "ignore",
    windowsHide: true,
  });
  await waitForServer(server, `${baseUrl}/`);
  browser = await chromium.launch();
  const page = await browser.newPage();
  page.setDefaultNavigationTimeout(30_000);

  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${baseUrl}/`, { waitUntil: "domcontentloaded" });
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
    }));
    const overflow = dimensions.document > width || dimensions.body > width;
    console.log(`viewport=${width} document=${dimensions.document} body=${dimensions.body} horizontal_overflow=${overflow}`);
    if (overflow) {
      errors += 1;
      const offenders = await page.evaluate(() => Array.from(document.querySelectorAll("body *"))
        .map(element => ({ element, rect: element.getBoundingClientRect() }))
        .filter(({ rect }) => rect.right > window.innerWidth + 1)
        .slice(0, 8)
        .map(({ element, rect }) => `${element.tagName.toLowerCase()}.${String(element.className).slice(0, 70)} right=${Math.round(rect.right)}`));
      console.log(`overflow_elements=${offenders.join(" | ")}`);
    }
    if (width === 1440) {
      await page.screenshot({ path: `${screenshotsDir}/home-current-desktop.png`, fullPage: true });
      const summary = page.locator("nav[aria-label='Main navigation'] summary");
      await summary.click();
      const menuVisible = await page.getByRole("heading", { name: "Our work" }).isVisible();
      console.log(`desktop_grouped_menu_visible=${menuVisible}`);
      if (!menuVisible) errors += 1;
      await page.screenshot({ path: `${screenshotsDir}/home-current-desktop-menu.png`, fullPage: true });
      await summary.click();
    }
    if (width === 390) {
      await page.getByRole("button", { name: "Open menu" }).click();
      const mobileMenu = page.getByRole("navigation", { name: "Mobile navigation" });
      const menuVisible = await mobileMenu.isVisible();
      const connectHeading = await page.getByRole("heading", { name: "Connect" }).last().isVisible();
      console.log(`mobile_menu_visible=${menuVisible} grouped_links_visible=${connectHeading}`);
      if (!menuVisible || !connectHeading) errors += 1;
      await page.keyboard.press("Escape");
      const escapeClosed = !(await mobileMenu.isVisible());
      const focusRestored = await page.getByRole("button", { name: "Open menu" }).evaluate(element => element === document.activeElement);
      console.log(`escape_closes_menu=${escapeClosed} focus_returns_to_menu_button=${focusRestored}`);
      if (!escapeClosed || !focusRestored) errors += 1;
      await page.getByRole("button", { name: "Open menu" }).click();
      await page.screenshot({ path: `${screenshotsDir}/home-current-mobile-menu.png`, fullPage: true });
      await page.getByRole("button", { name: "Close menu" }).click();
      await page.screenshot({ path: `${screenshotsDir}/home-current-mobile.png`, fullPage: true });
    }
  }

  for (const route of [
    "/resources/cattle-diseases",
    "/resources/healthy-soil",
    "/resources/chicken-health",
    "/resources/photo-library",
  ]) {
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const response = await page.goto(`${baseUrl}${route}`, { waitUntil: "domcontentloaded" });
      if (!response?.ok()) {
        console.log(`resource_route=${route} width=${width} http=${response?.status() ?? "no-response"}`);
        errors += 1;
        continue;
      }
      await page.getByRole("heading", { level: 1 }).waitFor({ state: "visible" });
      if (route !== "/resources/photo-library") {
        const guideHeading = page.frameLocator("iframe[title]").getByRole("heading", { level: 1 });
        await guideHeading.waitFor({ state: "visible" });
      } else {
        await page.locator("figure img").first().evaluate(image => image.decode());
      }
      const dimensions = await page.evaluate(() => ({
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
      }));
      const overflow = dimensions.document > width || dimensions.body > width;
      console.log(`resource_route=${route} width=${width} horizontal_overflow=${overflow}`);
      if (overflow) errors += 1;
    }
  }

  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto(`${baseUrl}/search?q=training`, { waitUntil: "domcontentloaded" });
  const resultHeading = page.getByRole("heading", { name: /result.*training|training.*result/i });
  await resultHeading.waitFor({ state: "visible", timeout: 10_000 });
  const trainingResult = await resultHeading.isVisible();
  const trainingLink = await page.getByRole("link", { name: "Training and learning" }).isVisible();
  console.log(`site_search_renders_results=${trainingResult && trainingLink}`);
  if (!trainingResult || !trainingLink) errors += 1;
  await page.getByRole("searchbox", { name: "Search query" }).fill("no-match-query-xyz");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  const noResultHeading = page.getByRole("heading", { name: /no results/i });
  await noResultHeading.waitFor({ state: "visible", timeout: 10_000 });
  const noResultMessage = await noResultHeading.isVisible();
  console.log(`site_search_has_truthful_empty_state=${noResultMessage}`);
  if (!noResultMessage) errors += 1;

  if (process.env.PAYPAL_UI_REVIEW === "1") {
    const paypalFailures = [];
    page.on("response", response => {
      const url = new URL(response.url());
      if (url.hostname.endsWith("paypal.com") && response.status() >= 400) {
        paypalFailures.push({ path: url.pathname, status: response.status() });
      }
    });
    const paymentReviewBase = process.env.PAYPAL_UI_REVIEW_URL ?? baseUrl;
    await page.goto(`${paymentReviewBase.replace(/\/$/, "")}/donate`, { waitUntil: "domcontentloaded" });
    const sdkStatus = page.getByRole("status");
    await sdkStatus.waitFor({ state: "visible", timeout: 10_000 });
    await page.waitForFunction(() => {
      const status = document.querySelector('[role="status"]')?.textContent ?? "";
      return !status.includes("Checking available PayPal payment methods");
    }, { timeout: 45_000 });
    const paypalMethods = await page.evaluate(() => {
      const visible = (selector) => Array.from(document.querySelectorAll(selector)).filter((element) => {
        const style = getComputedStyle(element);
        return style.display !== "none" && style.visibility !== "hidden" && element.getClientRects().length > 0;
      });
      const methods = [];
      if (visible("paypal-button").length) methods.push("paypal");
      if (!document.querySelector('section[aria-label="Pay by card"][hidden]')) methods.push("card");
      if (visible("paylater-button").length) methods.push("paylater");
      if (visible("paypal-credit-button").length) methods.push("credit");
      if (visible("venmo-button").length) methods.push("venmo");
      if (visible("apple-pay-button").length) methods.push("applepay");
      if (visible('button[aria-label="Pay with Google Pay"]').length) methods.push("googlepay");
      return {
        sdkScript: Boolean(document.querySelector('script[src*="/web-sdk/v6/core"]')),
        sdkScriptLoaded: document.querySelector('script[src*="/web-sdk/v6/core"]')?.dataset.loaded === "true",
        methods,
        status: document.querySelector('[role="status"]')?.textContent?.slice(0, 180) ?? "missing",
        sdkErrorCode: document.querySelector('[role="status"]')?.getAttribute("data-sdk-error-code") ?? "",
        fallbackVisible: Boolean(document.querySelector("details button")),
      };
    });
    paypalMethods.paypalFailures = paypalFailures;
    console.log(`paypal_v6_review=${JSON.stringify(paypalMethods)}`);
  }
} catch (error) {
  errors += 1;
  console.error(error instanceof Error ? error.message : String(error));
} finally {
  if (browser) await browser.close().catch(() => { errors += 1; });
  await stopServer(server).catch(() => { errors += 1; });
}

console.log(`ui-review: ${errors === 0 ? "PASS" : "FAIL"} widths=${widths.join(",")} errors=${errors}`);
if (errors) process.exitCode = 1;
