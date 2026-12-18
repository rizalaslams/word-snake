import puppeteer from "puppeteer-core";

const KEY = process.argv[2];
const browser = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: "new",
    args: [
        "--no-sandbox",
        "--use-fake-ui-for-media-stream",   // auto-grant mic permission
        "--use-fake-device-for-media-stream", // synthetic mic: beeping tone
        "--autoplay-policy=no-user-gesture-required",
        "--window-size=1280,900",
    ],
});
const page = await browser.newPage();
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 140)); });
page.on("pageerror", (e) => errors.push("PAGEERROR " + String(e).slice(0, 140)));

await page.goto(`https://word-snake.pollinations.app/#api_key=${KEY}`, { waitUntil: "load" });
await new Promise((r) => setTimeout(r, 2000));

const pre = await page.evaluate(() => ({
    orb: document.getElementById("orb-label").textContent,
    disabled: document.getElementById("talk").disabled,
}));
await page.evaluate(() => document.getElementById("talk").click());
await new Promise((r) => setTimeout(r, 12000)); // GM speaks round 1, mic tone streams back as the "answer"
const mid = await page.evaluate(() => ({
    state: document.body.className,
    banner: document.getElementById("banner").textContent,
    round: document.getElementById("round").textContent,
    slots: Array.from(document.querySelectorAll("#words span")).map((s) => s.textContent),
    log: document.getElementById("log").innerText.slice(0, 300),
    status: document.getElementById("status").textContent.slice(0, 80),
}));
await page.screenshot({ path: "/tmp/ws-selftest-mid.png", fullPage: true });
await new Promise((r) => setTimeout(r, 12000)); // judgment + likely game over (tone is not words)
const post = await page.evaluate(() => ({
    state: document.body.className,
    orb: document.getElementById("orb-label").textContent,
    log: document.getElementById("log").innerText.slice(0, 400),
    status: document.getElementById("status").textContent.slice(0, 80),
    endcard: !!document.getElementById("endcard"),
}));
await page.screenshot({ path: "/tmp/ws-selftest-post.png", fullPage: true });

// stop path
await page.evaluate(() => document.getElementById("stop")?.click()).catch(() => {});
await new Promise((r) => setTimeout(r, 1000));
const stopped = await page.evaluate(() => document.getElementById("status").textContent.slice(0, 40));
await browser.close();
console.log(JSON.stringify({ pre, mid, post, stopped, errors }, null, 1));
await browser.close();
