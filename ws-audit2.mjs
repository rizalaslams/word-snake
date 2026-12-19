import puppeteer from "puppeteer-core";
const KEY = process.argv[2];
const browser = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome", headless: "new",
    args: ["--no-sandbox", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream",
           "--autoplay-policy=no-user-gesture-required", "--window-size=1280,900"],
});
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e).slice(0, 110)));
await page.goto("http://localhost:8901/index.html", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 2500));
await page.evaluate((k) => { document.getElementById("connect").apiKey = k; }, KEY);
await new Promise((r) => setTimeout(r, 6000)); // autostart: no click at all
const p1 = await page.evaluate(() => ({
    body: document.body.className,
    glyph: document.getElementById("glyph").textContent,
    stage: document.getElementById("stage").textContent.slice(0, 26),
}));
await new Promise((r) => setTimeout(r, 45000)); // tone as answer -> judged
const p2 = await page.evaluate(() => ({
    body: document.body.className,
    stage: document.getElementById("stage").textContent.slice(0, 70),
    over: /game over/i.test(document.getElementById("stage").textContent) || document.body.className === "over",
}));
await page.screenshot({ path: "/tmp/ws-audit2.png", fullPage: true });
await browser.close();
console.log(JSON.stringify({ p1, p2, errors }, null, 1));
