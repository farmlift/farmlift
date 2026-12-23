import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";

const routes = [
  "/",
  "/about",
  "/programmes",
  "/regions",
  "/contact",
  "/search",
  "/donate",
  "/training",
  "/impact",
  "/partnerships",
  "/news",
  "/resources",
  "/resources/cattle-diseases",
  "/resources/healthy-soil",
  "/resources/chicken-health",
  "/resources/photo-library",
  "/get-involved",
  "/crm",
  "/crm/login",
  "/crm/leads",
  "/crm/applications",
  "/crm/contacts",
  "/crm/programs",
  "/crm/inbox",
  "/crm/tasks",
  "/crm/followups",
  "/crm/partnerships",
  "/programmes/farmer-empowerment",
  "/regions/kenya",
];

const impacts = ["critical", "serious", "moderate", "minor", "unknown"];
const violationCounts = Object.fromEntries(impacts.map(impact => [impact, 0]));
let errors = 0;
let server;
let browser;
let context;
let baseUrl = process.env.A11Y_URL || "<server-unavailable>";

async function reservePort() {
  const socket = createServer();
  await new Promise((resolve, reject) => {
    socket.once("error", reject);
    socket.listen(0, "127.0.0.1", resolve);
  });
  const address = socket.address();
  if (!address || typeof address === "string") {
    await new Promise(resolve => socket.close(resolve));
    throw new Error("Could not reserve an ephemeral TCP port.");
  }
  await new Promise((resolve, reject) => socket.close(error => error ? reject(error) : resolve()));
  return address.port;
}

function startServer(port) {
  const nextCli = fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url));
  const child = spawn(process.execPath, [
    nextCli,
    "dev",
    "--hostname",
    "127.0.0.1",
    "--port",
    String(port),
  ], {
    cwd: process.cwd(),
    env: process.env,
    stdio: "ignore",
    windowsHide: true,
  });
  child.on("error", error => { child.startError = error; });
  return child;
}
async function waitForServer(child, url, timeoutMs = 60_000) {
  const deadline = Date.now() + timeoutMs;
  let lastError;
  while (Date.now() < deadline) {
    if (child.startError) throw child.startError;
    if (child.exitCode !== null) {
      throw new Error(`Local Next.js server exited before readiness.\n${child.outputTail}`);
    }
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(1500) });
      if (response.ok) return;
      lastError = new Error(`Readiness request returned HTTP ${response.status}.`);
    } catch (error) {
      lastError = error;
    }
    await delay(500);
  }
  throw new Error(`Local Next.js server was not ready within ${timeoutMs}ms: ${lastError}\n${child.outputTail}`);
}

async function stopServer(child) {
  if (!child || child.exitCode !== null || child.signalCode !== null) return;
  const exited = new Promise(resolve => child.once("exit", resolve));
  child.kill("SIGTERM");
  await Promise.race([exited, delay(5000)]);

  if (child.exitCode === null && child.signalCode === null) {
    if (process.platform === "win32" && child.pid) {
      const killer = spawn("taskkill.exe", ["/PID", String(child.pid), "/T", "/F"], {
        stdio: "ignore",
        windowsHide: true,
      });
      await Promise.race([
        new Promise(resolve => killer.once("close", resolve)),
        delay(3000),
      ]);
    } else {
      child.kill("SIGKILL");
    }
  }

  await Promise.race([exited, delay(5000)]);
  if (child.exitCode === null && child.signalCode === null) {
    child.kill("SIGKILL");
    throw new Error("Local Next.js server could not be stopped cleanly.");
  }
}
async function main() {
  try {
    if (!process.env.A11Y_URL) {
      const port = await reservePort();
      baseUrl = `http://127.0.0.1:${port}`;
      server = startServer(port);
      console.log(`Starting local Next.js server at ${baseUrl}`);
      await waitForServer(server, `${baseUrl}/`);
    }

    const targets = process.env.A11Y_URL
      ? [process.env.A11Y_URL]
      : routes.map(route => new URL(route, baseUrl).toString());

    browser = await chromium.launch();
    context = await browser.newContext();
    const page = await context.newPage();
    page.setDefaultNavigationTimeout(30_000);

    for (const url of targets) {
      console.log(`\n=== Auditing ${url} ===`);
      try {
        await page.goto(url, { waitUntil: "domcontentloaded" });
        await page.getByRole("heading", { level: 1 }).waitFor({ state: "visible", timeout: 10_000 });
        const results = await new AxeBuilder({ page }).analyze();
        if (results.violations.length === 0) {
          console.log("  No violations found.");
          continue;
        }
        for (const violation of results.violations) {
          const impact = violation.impact || "unknown";
          violationCounts[impact] = (violationCounts[impact] || 0) + 1;
          console.log(`  [${impact}] ${violation.id}: ${violation.description} (${violation.nodes.length} node(s))`);
          for (const node of violation.nodes) {
            console.log(`    Target: ${node.target.join(" > ")}`);
            console.log(`    Summary: ${node.failureSummary || node.html}`);
          }
        }
      } catch (error) {
        errors += 1;
        console.error(`  Audit error for ${url}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  } catch (error) {
    errors += 1;
    console.error(`a11y-audit error: ${error instanceof Error ? error.stack || error.message : String(error)}`);
  } finally {
    if (context) {
      try {
        await context.close();
      } catch (error) {
        errors += 1;
        console.error(`a11y-audit teardown error (context): ${error instanceof Error ? error.message : String(error)}`);
      }
    }
    if (browser) {
      try {
        await browser.close();
      } catch (error) {
        errors += 1;
        console.error(`a11y-audit teardown error (browser): ${error instanceof Error ? error.message : String(error)}`);
      }
    }
    if (server) {
      try {
        await stopServer(server);
      } catch (error) {
        errors += 1;
        console.error(`a11y-audit teardown error (server): ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  }

  const violations = Object.values(violationCounts).reduce((sum, count) => sum + count, 0);
  const counts = impacts.map(impact => `${impact}=${violationCounts[impact]}`).join(" ");
  const result = violations === 0 && errors === 0 ? "PASS" : "FAIL";
  console.log(`a11y-audit: ${result} violations=${violations} errors=${errors} url=${baseUrl} ${counts}`);
  if (result === "FAIL") process.exitCode = 1;
}

main().catch(error => {
  console.error(`a11y-audit fatal error: ${error instanceof Error ? error.stack || error.message : String(error)}`);
  console.log(`a11y-audit: FAIL violations=0 errors=1 url=${baseUrl}`);
  process.exitCode = 1;
});
