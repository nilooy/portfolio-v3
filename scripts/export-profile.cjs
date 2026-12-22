// Run after the Astro build with Playwright and its Chromium browser available.
// Rebuild again to include both static downloads in the deployment.
const { chromium } = require("playwright")
const fs = require("node:fs")
const path = require("node:path")
const root = path.resolve(__dirname, "../dist")
const output = path.resolve(__dirname, "../public")

async function exportProfile() {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: "light" })
    const site = "https://www.nilooy.dev"
    await page.route("**/*", route => {
      const url = new URL(route.request().url())
      const pathname = url.pathname
      const file = path.resolve(root, "." + (path.extname(pathname) ? pathname : pathname + "/index.html"))
      if (url.origin !== site || !file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.abort()
      return route.fulfill({ path: file })
    })
    await page.goto(site + "/", { waitUntil: "networkidle" })
    await page.addStyleTag({ content: `
      .frame.intro { width: 1060px; padding: 0; min-height: 630px; }
      .hero { border: none; }
      .hero .name { font-size: 27px; }
      .hero h1 { font-size: 71px; }
      .hero .pitch { font-size: 23px; margin-top: 30px; }
      .hero .meta { font-size: 19px; color: var(--ink); margin-top: 26px; }
      .hero .actions, #header { display: none; }
      .hero .visual { margin-left: 2%; }
      .hero .identity::after { content: "nilooy.dev"; display: block; margin-top: 44px; font-weight: 700; font-size: 23px; color: var(--accent); }
      .hero .identity .pitch a { text-decoration: none; }
    ` })
    await page.evaluate(() => document.fonts.ready)
    const preview = await page.screenshot()
    await page.goto(site + "/cv", { waitUntil: "networkidle" })
    await page.emulateMedia({ media: "print" })
    await page.evaluate(() => document.fonts.ready)
    const pdf = await page.pdf({ format: "A4", preferCSSPageSize: true, printBackground: true })
    if (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length !== 1) {
      throw new Error("Review CV pagination before publishing")
    }
    fs.writeFileSync(path.join(output, "open-graph.png"), preview)
    fs.writeFileSync(path.join(output, "Niloy-CV.pdf"), pdf)
  } finally {
    await browser.close()
  }
}
exportProfile().catch(error => { console.error(error); process.exitCode = 1 })
