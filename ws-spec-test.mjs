import puppeteer from "puppeteer-core";
const KEY = process.argv[2];
const BASE = "http://localhost:8901";
const browser = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome", headless: "new",
    args: ["--no-sandbox", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream",
           "--autoplay-policy=no-user-gesture-required", "--window-size=1280,900"],
});
const page = await browser.newPage();
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 140)); });
page.on("pageerror", (e) => errors.push("PAGEERROR " + String(e).slice(0, 140)));

await page.setViewport({ width: 1280, height: 900 });
await page.goto(`${BASE}/index.html#api_key=${KEY}`, { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 1800));
await page.screenshot({ path: "/tmp/spec-idle-desktop.png", fullPage: true });
const idle = await page.evaluate(() => ({
    glyph: document.getElementById("glyph").textContent,
    state: document.getElementById("state").textContent,
    orb: document.getElementById("orb-label").textContent,
    fontLoaded: document.fonts.check("640 20rem Fraunces"),
}));

await page.evaluate(() => document.getElementById("talk").click());
await new Promise((r) => setTimeout(r, 11000));
const mid = await page.evaluate(() => ({
    body: document.body.className,
    glyph: document.getElementById("glyph").textContent,
    state: document.getElementById("state").textContent.slice(0, 60),
    stage: document.getElementById("stage").textContent.slice(0, 60),
    tracePts: document.getElementById("trace").getAttribute("points")?.split(" ").length || 0,
}));
await page.screenshot({ path: "/tmp/spec-mid-desktop.png", fullPage: true });

// verdict visible? force-check the panel after the tone "answer"
await new Promise((r) => setTimeout(r, 9000));
const post = await page.evaluate(() => ({
    body: document.body.className,
    glyph: document.getElementById("glyph").textContent,
    stage: document.getElementById("stage").textContent.slice(0, 80),
}));
await page.screenshot({ path: "/tmp/spec-post-desktop.png", fullPage: true });

// phone viewport idle
await page.setViewport({ width: 390, height: 844 });
await new Promise((r) => setTimeout(r, 600));
await page.screenshot({ path: "/tmp/spec-phone.png", fullPage: true });
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

// stop path
await page.setViewport({ width: 1280, height: 900 });
await page.evaluate(() => document.getElementById("stop")?.click()).catch(() => {});
await new Promise((r) => setTimeout(r, 800));
const stopped = await page.evaluate(() => document.getElementById("state").textContent.slice(0, 40));

await browser.close();
console.log(JSON.stringify({ idle, mid, post, overflowPx: overflow, stopped, errors }, null, 1));
