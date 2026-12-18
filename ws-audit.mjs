import puppeteer from "puppeteer-core";
const KEY = process.argv[2];
const browser = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome", headless: "new",
    args: ["--no-sandbox", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream",
           "--autoplay-policy=no-user-gesture-required", "--window-size=1280,900"],
});
const page = await browser.newPage();
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 120)); });
page.on("pageerror", (e) => errors.push("PAGEERROR " + String(e).slice(0, 120)));
await page.goto("http://localhost:8901/index.html", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 2500));
const phases = [];
phases.push(["signed-out", await page.evaluate(() => ({
    orb: document.getElementById("talk").disabled,
    connect: !!document.querySelector("polli-connect"),
}))]);
await page.evaluate((k) => { document.getElementById("connect").apiKey = k; }, KEY);
await new Promise((r) => setTimeout(r, 900));
phases.push(["connected", await page.evaluate(() => ({
    orb: document.getElementById("talk").disabled,
    label: document.getElementById("orb-label").textContent,
}))]);
await page.evaluate(() => document.getElementById("talk").click());
await new Promise((r) => setTimeout(r, 11000));
phases.push(["round-1", await page.evaluate(() => ({
    body: document.body.className,
    glyph: document.getElementById("glyph").textContent,
    stage: document.getElementById("stage").textContent.slice(0, 30),
}))]);
await new Promise((r) => setTimeout(r, 14000));
phases.push(["judged", await page.evaluate(() => ({
    body: document.body.className,
    glyph: document.getElementById("glyph").textContent,
    stage: document.getElementById("stage").textContent.slice(0, 40),
    orb: document.getElementById("orb-label").textContent,
}))]);
await page.evaluate(() => document.getElementById("stop")?.click()).catch(() => {});
await new Promise((r) => setTimeout(r, 800));
phases.push(["stopped", await page.evaluate(() => document.getElementById("state").textContent.slice(0, 34))]);
await browser.close();
console.log(JSON.stringify({ phases, errors }, null, 1));
