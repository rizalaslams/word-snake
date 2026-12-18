import puppeteer from "puppeteer-core";
const browser = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome", headless: "new",
    args: ["--no-sandbox", "--window-size=1280,720"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 2 });
await page.goto("http://localhost:8901/index.html", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 2500));
await page.evaluate(() => {
    setRound(2);
    $("glyph").textContent = 2;
    showListening(4);
    showVerdict("Round 2. Repeat after me: sun, book, apple, river.", "sun book apple river");
});
await new Promise((r) => setTimeout(r, 900));
await page.screenshot({ path: "/tmp/submission-shot.png" });
await browser.close();
console.log("shot saved");
