import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "recordings");
const base = "https://stillform-sepia.vercel.app";
const product = "/products/heavyweight-tee";

const q = (entries) => new URLSearchParams({ internal: "1", ...entries }).toString();
const href = (pathname, search) => `${base}${pathname}?${search}`;

const rail = q({ preview: "rail" });
const grid = q({ preview: "grid" });
const choose = q({ "preview.size_suggestion": "choose", "preview.complete_the_look": "shown", "preview.associate_greeting": "silent" });
const suggested = q({ "preview.size_suggestion": "suggested", "preview.complete_the_look": "shown", "preview.associate_greeting": "silent" });
const hidden = q({ "preview.size_suggestion": "choose", "preview.complete_the_look": "hidden", "preview.associate_greeting": "silent" });
const speaks = q({ "preview.size_suggestion": "choose", "preview.complete_the_look": "shown", "preview.associate_greeting": "speaks" });
const phoneReturn = q({ "preview.size_suggestion": "choose", "preview.buy_bar": "return", "preview.associate_greeting": "silent" });
const phoneAdds = q({ "preview.size_suggestion": "suggested", "preview.buy_bar": "adds", "preview.associate_greeting": "silent" });

const css = `
  @import url("https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;500&display=swap");
  html, body { margin: 0; height: 100%; background: #121110; color: #f8f6f1; }
  body { font-family: Archivo, "Segoe UI", sans-serif; }
  .slate { height: 100%; display: flex; flex-direction: column; justify-content: flex-end; padding: 0 96px 112px; box-sizing: border-box; }
  .kicker { margin: 0 0 22px; font-size: 14px; letter-spacing: 0.32em; text-transform: uppercase; color: #e8c27a; }
  h1 { margin: 0; font-weight: 300; letter-spacing: -0.045em; font-size: 96px; line-height: 0.92; }
  .line { margin: 28px 0 0; max-width: 16em; font-size: 28px; line-height: 1.35; font-weight: 400; color: #eeeae3; }
  .slate.center { justify-content: center; padding-bottom: 96px; }
  ol { list-style: none; margin: 40px 0 0; padding: 0; width: min(1280px, 100%); }
  li { display: grid; grid-template-columns: 64px 1fr auto; gap: 18px; align-items: baseline; padding: 14px 0; border-top: 1px solid rgb(248 246 241 / 0.16); font-size: 28px; font-weight: 300; letter-spacing: -0.03em; }
  li b { font-weight: 400; color: #e8c27a; font-size: 15px; letter-spacing: 0.18em; }
  li em { font-style: normal; color: #8f887c; font-size: 18px; letter-spacing: 0; }
  .phones { height: 100%; box-sizing: border-box; padding: 28px 0 128px; display: grid; grid-template-columns: 1fr 1fr; align-items: center; justify-items: center; background: #121110; }
  .phone { width: 430px; }
  .phone p { margin: 0 0 14px; text-align: center; letter-spacing: 0.22em; text-transform: uppercase; font-size: 13px; color: #e8c27a; }
  .phone iframe { width: 390px; height: 720px; border: 0; border-radius: 28px; background: #eeeae3; box-shadow: 0 0 0 10px #1c1b19, 0 30px 80px rgb(0 0 0 / 0.45); display: block; margin: 0 auto; }
`;

const pageShell = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;
const slate = (kicker, title, line) => pageShell(`<section class="slate"><p class="kicker">${kicker}</p><h1>${title}</h1><p class="line">${line}</p></section>`);
const tests = pageShell(`<section class="slate center"><p class="kicker">Flagsmith</p><h1>Five tests.</h1><ol>
  <li><b>01</b><span>Homepage</span><em>rail or grid</em></li>
  <li><b>02</b><span>A suggested size</span><em>choose or suggested</em></li>
  <li><b>03</b><span>Complete the look</span><em>shown or hidden</em></li>
  <li><b>04</b><span>The associate</span><em>silent or speaks</em></li>
  <li><b>05</b><span>The phone bar</span><em>return or add</em></li>
</ol></section>`);

const phones = pageShell(`<div class="phones">
  <div class="phone"><p>Scrolls back · shipped</p><iframe title="Return" src="${href(product, phoneReturn)}"></iframe></div>
  <div class="phone"><p>Adds the size</p><iframe title="Adds" src="${href(product, phoneAdds)}"></iframe></div>
</div>`);

mkdirSync(outDir, { recursive: true });
let started = Date.now();
const marks = [];
const log = (label) => {
  const t = Number(((Date.now() - started) / 1000).toFixed(1));
  marks.push({ t, label });
  console.log(`${t}s  ${label}`);
};

const browser = await chromium.launch({ channel: "chrome", headless: true });
const context = await browser.newContext({
  viewport: { width: 1920, height: 1080 },
  deviceScaleFactor: 1,
  colorScheme: "light",
  locale: "en-US",
  recordVideo: { dir: outDir, size: { width: 1920, height: 1080 } },
});
await context.addInitScript(() => {
  const style = document.createElement("style");
  style.textContent = "@keyframes rec-ping { to { transform: scale(1.8); opacity: 0; } }";
  document.documentElement.appendChild(style);
  const cursor = document.createElement("div");
  cursor.id = "rec-cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.style.cssText = "position:fixed;z-index:2147483647;left:0;top:0;width:22px;height:22px;pointer-events:none;transform:translate(-80px,-80px)";
  cursor.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24"><path d="M3 2 L3 19.5 L8 14.8 L11.4 22 L14.2 20.9 L10.7 13.8 L17.8 13.8 Z" fill="#f8f6f1" stroke="#121110" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
  document.documentElement.appendChild(cursor);
  const place = (event) => {
    cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
  };
  addEventListener("pointermove", place, true);
  addEventListener("pointerdown", (event) => {
    place(event);
    const ring = document.createElement("div");
    ring.style.cssText = `position:fixed;z-index:2147483646;left:${event.clientX - 10}px;top:${event.clientY - 10}px;width:20px;height:20px;border:2px solid #f8f6f1;border-radius:50%;pointer-events:none;animation:rec-ping .45s ease-out forwards`;
    document.documentElement.appendChild(ring);
    setTimeout(() => ring.remove(), 460);
  }, true);
});

const page = await context.newPage();
started = Date.now();
page.setDefaultTimeout(30_000);
const video = page.video();
let finished = false;

const hold = (ms) => page.waitForTimeout(ms);
const caption = async (kicker, line, place = "bottom") => {
  await page.evaluate(({ kicker, line, place }) => {
    let bar = document.getElementById("rec-caption");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "rec-caption";
      document.body.appendChild(bar);
    }
    const edge = place === "top" ? "top:88px;left:36px;" : place === "right" ? "top:88px;right:36px;left:auto;" : "bottom:36px;left:36px;";
    bar.style.cssText = `position:fixed;z-index:2147483640;${edge}max-width:520px;display:flex;flex-direction:column;gap:6px;padding:16px 18px;background:#121110;color:#f8f6f1;font-family:Archivo,Segoe UI,sans-serif;pointer-events:none`;
    bar.innerHTML = `<div style="font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:#e8c27a">${kicker}</div><div style="font-size:22px;font-weight:400;letter-spacing:-.02em">${line}</div>`;
  }, { kicker, line, place });
};
const open = async (url) => {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 15_000 });
      return;
    } catch (error) {
      if (attempt === 2) throw error;
      console.log(`retry ${attempt + 1}: ${url}`);
      await hold(1000);
    }
  }
};
const show = async (url, kicker, line, ready, place = "bottom") => {
  log(kicker);
  await open(url);
  await page.evaluate(() => {
    const cursor = document.getElementById("rec-cursor");
    if (cursor) cursor.style.transform = "translate(-80px,-80px)";
  });
  await ready();
  await caption(kicker, line, place);
  await hold(400);
};
const glide = async (y, duration = 1600) => {
  await page.evaluate(async ({ target, duration }) => {
    const start = window.scrollY;
    const dist = target - start;
    const t0 = performance.now();
    await new Promise((resolve) => {
      const step = (now) => {
        const t = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        window.scrollTo(0, start + dist * eased);
        if (t < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
  }, { target: y, duration });
};
const hideCaption = async () => {
  await page.evaluate(() => document.getElementById("rec-caption")?.remove());
};

try {
  log("open");
  await page.setContent(slate("Flagsmith · Toggle Wars", "STILLFORM", "Five decisions a shop usually ships by taste. Each one sat behind a flag. Real visits decided them."), { waitUntil: "load" });
  await hold(6500);

  log("Five tests");
  await page.setContent(tests, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await hold(8000);

  await show(href("/", rail), "What shipped", "The homepage is a rail. A hand along it brings a piece forward. Take it down, and it leaves the rail.", () => page.locator("[data-garment='0']").waitFor(), "top");
  await hold(900);
  const stage = await page.locator("[data-stage]").boundingBox();
  if (stage) {
    const y = stage.y + stage.height * 0.62;
    await page.mouse.move(stage.x + 70, y);
    for (let step = 1; step <= 12; step++) {
      await page.mouse.move(stage.x + 70 + ((stage.width - 140) * step) / 12, y, { steps: 8 });
      await hold(280);
    }
  }
  await hold(900);
  const takeDown = page.getByRole("button", { name: "Take it down" });
  if (await takeDown.count()) {
    await takeDown.click();
    await page.getByRole("link", { name: "Full details" }).waitFor();
    await caption("What shipped", "The piece comes off the rail. Size, cloth, and the bag, without leaving the homepage.");
    await hold(5500);
    await page.getByRole("button", { name: "Back to the rail" }).click();
    await hold(1200);
  }

  await show(href("/", grid), "The other homepage", "The same ten pieces, in the same order, as a grid. Nothing comes off a rail.", () => page.getByText("Choose a piece to see it up close.").waitFor(), "right");
  await hold(3500);
  await glide(780, 1800);
  await hold(4000);

  await show(href(product, choose), "Size · shipped", "Nothing is selected. The add is refused until a size is chosen.", () => page.getByRole("heading", { level: 1 }).waitFor());
  await hold(2500);
  await page.getByRole("button", { name: "Add to bag" }).click();
  await page.getByText("Choose a size first.").waitFor();
  await caption("Size · shipped", "Nothing is selected. The page says: choose a size first.");
  await hold(4000);

  await show(href(product, suggested), "Size · the variation", "A middle in-stock size starts selected, and the label says it is a suggestion.", () => page.getByText(/Size — suggested/i).waitFor());
  await hold(5500);

  await show(href(product, choose), "Complete the look · shipped", "The pieces to wear with it stay on the page.", async () => {
    await page.locator("#pairs-title").waitFor();
    await page.locator("#pairs-title").evaluate((node) => node.scrollIntoView({ block: "center", behavior: "instant" }));
  });
  await caption("Complete the look · shipped", "Wear it with stays on the page. This is the version that shipped.");
  await hold(5500);

  await show(href(product, hidden), "Complete the look · the variation", "Hiding the block was expected to lose. The row is gone. The cloth section meets the footer.", async () => {
    await page.getByRole("heading", { level: 1 }).waitFor();
    await hold(800);
    if (await page.locator("#pairs-title").count()) throw new Error("Complete the look is still on the hidden page");
  });
  const cloth = page.locator("#cloth-title");
  if (await cloth.count()) {
    const top = await cloth.evaluate((node) => node.getBoundingClientRect().top + window.scrollY);
    await glide(Math.max(0, top - 80), 1400);
  }
  await hold(4500);

  await show(href(product, choose), "Associate · shipped", "The associate stays quiet. The button is there. Nothing opens on its own.", async () => {
    await page.getByRole("button", { name: "Ask the studio" }).waitFor();
    if (await page.getByRole("dialog").count()) throw new Error("The silent associate opened a dialog");
  });
  await hold(4500);

  await show(href(product, speaks), "Associate · the variation", "One line, and one question. This preview opens at once. On the live store it waits eight seconds.", async () => {
    await page.getByRole("dialog").waitFor();
    await page.evaluate(() => window.scrollTo(0, 0));
  });
  await hold(6000);

  log("Phone");
  await page.setContent(phones, { waitUntil: "load" });
  await caption("Phone · the sizes", "Left, nothing is selected. Right, a middle size is already chosen, and labelled.");
  let frames = [];
  for (let attempt = 0; attempt < 40 && frames.length < 2; attempt++) {
    frames = page.frames().filter((frame) => frame.url().includes("/products/"));
    if (frames.length < 2) await hold(250);
  }
  const returning = () => frames.find((frame) => frame.url().includes("buy_bar=return"));
  const adding = () => frames.find((frame) => frame.url().includes("buy_bar=adds"));
  await Promise.all(frames.map((frame) => frame.getByText(/Size/i).first().waitFor({ state: "attached" })));
  if (!returning() || !adding()) throw new Error("phone frames did not load");
  await hold(5000);
  await caption("Phone bar", "Once the sizes leave the screen, one bar returns to them. The other adds the size already chosen.");
  await Promise.all(frames.map((frame) => frame.evaluate(() => {
    const panel = document.querySelector("fieldset")?.parentElement;
    if (!panel) return;
    const rect = panel.getBoundingClientRect();
    window.scrollBy(0, rect.bottom + 40);
  })));
  const barButton = (frame, name) => frame.locator("div.fixed.bottom-0").getByRole("button", { name });
  await Promise.all([
    barButton(returning(), "Choose a size").waitFor(),
    barButton(adding(), "Add to bag").waitFor(),
  ]);
  await hold(5500);

  log("Who is in the store");
  await open(href("/live", "internal=1"));
  await page.getByRole("heading", { name: "Who is in the store." }).waitFor();
  await page.getByRole("img", { name: /Map of visitors from [1-9]/ }).waitFor();
  await page.waitForFunction(() => {
    const label = [...document.querySelectorAll("dt")].find((node) => node.textContent?.trim() === "Visitors");
    const value = Number(label?.parentElement?.querySelector("dd")?.textContent?.replace(/,/g, ""));
    return value >= 50;
  });
  await page.getByText("India").first().waitFor({ state: "attached" });
  await hold(1800);
  await caption("Who is in the store", "The log has loaded. Visitors, countries, cities, and the map. These numbers keep moving.", "bottom");
  await hold(7000);
  const funnelTop = await page.getByRole("heading", { name: "From visit to order" }).evaluate((node) => node.getBoundingClientRect().top + window.scrollY);
  await glide(Math.max(0, funnelTop - 120), 1800);
  await caption("The log", "From visit to order, and the five experiments as this log counted them. Flagsmith's scorecard is the decision.", "bottom");
  await hold(7000);
  const sourcesTop = await page.getByRole("heading", { name: "Where they came from" }).evaluate((node) => node.getBoundingClientRect().top + window.scrollY);
  await glide(Math.max(0, sourcesTop - 140), 1600);
  await caption("Where they came from", "Posts and chats. The countries, the pieces they opened, and the hours they arrived.", "bottom");
  await hold(6000);
  await hideCaption();
  const resultTop = await page.locator("#result").evaluate((node) => node.getBoundingClientRect().top + window.scrollY);
  await glide(Math.max(0, resultTop - 40), 1600);
  await hold(5500);
  const cards = page.locator("article");
  const cardCount = await cards.count();
  for (let i = 0; i < cardCount; i++) {
    await cards.nth(i).evaluate((node) => node.scrollIntoView({ block: "start", behavior: "instant" }));
    await hold(i === 0 ? 5000 : 4200);
    if (i === 0) {
      const imageTop = await cards.nth(0).locator("img").evaluate((node) => node.getBoundingClientRect().top + window.scrollY);
      await glide(Math.max(0, imageTop - 24), 1200);
      await hold(5500);
    }
  }

  await page.setContent(slate("Ended 29 November, 13:41 IST", "The rail stayed.", "96.3% chance the grid was ahead. The interval ran from −9% to +195%, so it includes zero. The other four never reached 50 people a side."), { waitUntil: "load" });
  await hold(8000);
  finished = true;
  log("done");
} catch (error) {
  log(`failed ${error instanceof Error ? error.message : String(error)}`);
  await page.screenshot({ path: path.join(outDir, "judge-demo-error.png") }).catch(() => undefined);
  throw error;
} finally {
  writeFileSync(path.join(outDir, "judge-demo-marks.json"), JSON.stringify(marks, null, 2));
  await context.close();
  await browser.close();
  const webm = await video.path();
  if (!finished) {
    console.log(`stopped before the end. webm kept at ${webm}`);
  } else {
    const mp4 = path.join(outDir, "stillform-judges.mp4");
    const encoded = spawnSync(
      "C:\\ffmpeg\\ffmpeg.exe",
      ["-y", "-i", webm, "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-crf", "18", mp4],
      { stdio: "inherit" },
    );
    if (encoded.status !== 0) throw new Error("ffmpeg failed");
    console.log(mp4);
  }
}
