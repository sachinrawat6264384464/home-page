import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import path from "node:path";

const PORT = Number(process.env.SMOKE_PORT || "3101");
const BASE_URL = `http://127.0.0.1:${PORT}`;
const NEXT_BIN = path.resolve("node_modules/next/dist/bin/next");

async function waitForServer(url, timeoutMs = 20000) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.status < 500) return;
    } catch {
      // Server still booting
    }
    await new Promise((resolve) => setTimeout(resolve, 400));
  }
  throw new Error(`Timed out waiting for Next.js server at ${url}`);
}

async function checkPage(routePath, expectedSnippets) {
  const res = await fetch(`${BASE_URL}${routePath}`);
  assert.equal(res.status, 200, `Expected 200 for ${routePath}, got ${res.status}`);
  const html = await res.text();
  for (const snippet of expectedSnippets) {
    assert.ok(
      html.includes(snippet),
      `Expected ${routePath} HTML to include "${snippet}"`
    );
  }
  console.log(`PASS GET ${routePath} -> 200 (${html.length} bytes)`);
}

async function checkAsset(assetPath) {
  const res = await fetch(`${BASE_URL}${assetPath}`);
  assert.equal(res.status, 200, `Expected 200 for ${assetPath}, got ${res.status}`);
  const buf = await res.arrayBuffer();
  assert.ok(buf.byteLength > 0, `Expected non-empty asset at ${assetPath}`);
  console.log(`PASS GET ${assetPath} -> 200 (${buf.byteLength} bytes)`);
}

async function checkContactApiValidation(payload, label) {
  const res = await fetch(`${BASE_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  assert.equal(
    res.status,
    400,
    `Expected 400 for ${label}, got ${res.status}`
  );
  const json = await res.json();
  assert.ok(
    typeof json.error === "string" && json.error.length > 0,
    `Expected error message for ${label}`
  );
  console.log(`PASS POST /api/contact (${label}) -> 400`);
}

async function main() {
  const server = spawn(process.execPath, [NEXT_BIN, "start", "-p", String(PORT)], {
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, PORT: String(PORT) },
  });

  let stderrBuffer = "";
  server.stderr.on("data", (chunk) => {
    stderrBuffer += chunk.toString();
  });

  try {
    await waitForServer(`${BASE_URL}/`);

    await checkPage("/", [
      "Harish Home",
      "WHAT WE BRING TO EVERY SPACE",
      "THE ESSENCE OF THE WORLD",
      "WHAT SETS",
      "TRANSFORMING HOMES WITH INTEGRITY",
    ]);

    await checkPage("/about", [
      "THE ORIGIN OF",
      "DIRECTOR",
      "Harish Thakur",
    ]);

    await checkPage("/contact", [
      "CONTACT US",
      "Send Us a Message",
      "Our Location",
    ]);

    await checkAsset("/harish-footer-logo.png");
    await checkAsset("/director-harish-thakur.jpg");

    await checkContactApiValidation({}, "missing required fields");
    await checkContactApiValidation(
      {
        name: "Test User",
        phone: "+91 9876543210",
        email: "invalid-email",
        message: "Hello",
      },
      "invalid email format"
    );

    console.log("ALL SMOKE TESTS PASSED");
  } catch (err) {
    if (stderrBuffer.trim()) {
      console.error("Server stderr:\n", stderrBuffer.trim());
    }
    throw err;
  } finally {
    server.kill("SIGTERM");
  }
}

main().catch((err) => {
  console.error("SMOKE TEST FAILED:", err);
  process.exit(1);
});
