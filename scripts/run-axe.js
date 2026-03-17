const puppeteer = require("puppeteer-core");
const axeCore = require("axe-core");

(async () => {
  // Try to use system Chrome/Chromium. You may set CHROME_PATH env var.
  const possiblePaths = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
  ].filter(Boolean);

  let launchOptions = { headless: true };
  if (possiblePaths.length) launchOptions.executablePath = possiblePaths[0];

  const browser = await puppeteer.launch(launchOptions);
  const page = await browser.newPage();
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle2" });

  // Inject axe
  await page.evaluate((axeSource) => {
    const script = document.createElement("script");
    script.innerHTML = axeSource;
    document.head.appendChild(script);
  }, axeCore.source);

  const results = await page.evaluate(async () => {
    return await window.axe.run();
  });

  console.log(JSON.stringify(results, null, 2));
  await browser.close();
})();
