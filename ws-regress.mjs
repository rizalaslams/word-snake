import puppeteer from "puppeteer-core";
const KEY = process.argv[2];
const browser = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome", headless: "new",
    args: ["--no-sandbox", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream",
           "--autoplay-policy=no-user-gesture-required", "--window-size=1280,900"],
});
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e).slice(0, 100)));
await page.goto("http://localhost:8901/index.html", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 2500));
await page.evaluate((k) => { document.getElementById("connect").apiKey = k; }, KEY);
await new Promise((r) => setTimeout(r, 900));
// RACUNI: persis kondisi setelah game over (transkrip lama masih di buffer)
await page.evaluate(() => {
    gmRaw = "Nice, that was spot on! Round 3. Game over — you survived 2 rounds.";
    gameOver = false;
    setRound(3);
});
await page.evaluate(() => document.getElementById("talk").click());
await new Promise((r) => setTimeout(r, 9000));
const mid = await page.evaluate(() => ({
    body: document.body.className,
    glyph: document.getElementById("glyph").textContent,
    round: document.getElementById("round").textContent,
    stage: document.getElementById("stage").textContent.slice(0, 30),
}));
await new Promise((r) => setTimeout(r, 8000));
const late = await page.evaluate(() => ({
    body: document.body.className,
    glyph: document.getElementById("glyph").textContent,
}));
await browser.close();
console.log(JSON.stringify({ mid, late, errors }, null, 1));
