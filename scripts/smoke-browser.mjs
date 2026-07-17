import puppeteer from 'puppeteer-core'

const baseUrl = (process.env.SMOKE_URL ?? 'http://127.0.0.1:3000/').replace(/\/?$/, '/')
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
})
const failures = []
const consoleErrors = []

try {
  for (const width of [320, 390, 768, 1440, 1920, 2560, 3840]) {
    const page = await browser.newPage()
    await page.setViewport({ width, height: width < 900 ? 844 : 1000, deviceScaleFactor: 1 })
    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(`${width}px console: ${message.text()}`)
    })
    page.on('pageerror', (error) => consoleErrors.push(`${width}px page: ${error.message}`))
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })

    const initial = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      h1: document.querySelectorAll('h1').length,
      sections: ['approach', 'principles', 'contact'].filter((id) => document.getElementById(id)).length,
    }))
    if (initial.overflow > 1) failures.push(`${width}px document overflows by ${initial.overflow}px.`)
    if (initial.h1 !== 1) failures.push(`${width}px rendered ${initial.h1} h1 elements, expected 1.`)
    if (initial.sections !== 3) failures.push(`${width}px is missing a required section.`)

    if (width === 320 || width === 390) {
      const mobileBar = await page.evaluate(() => {
        const bar = document.querySelector('.mobile-contact')
        if (!bar) return null
        const rect = bar.getBoundingClientRect()
        return { display: getComputedStyle(bar).display, height: rect.height }
      })
      if (!mobileBar || mobileBar.display === 'none') failures.push(`${width}px mobile CTA bar is not visible.`)
      if (mobileBar && mobileBar.height < 56) failures.push(`${width}px mobile CTA bar is too small: ${mobileBar.height}px.`)
    }

    if (width === 1440) {
      const sections = await page.evaluate(() => {
        const approach = document.getElementById('approach')
        const principles = document.getElementById('principles')
        const contact = document.getElementById('contact')
        return {
          approachTop: approach?.getBoundingClientRect().top ?? 0,
          principlesTop: principles?.getBoundingClientRect().top ?? 0,
          contactTop: contact?.getBoundingClientRect().top ?? 0,
        }
      })
      if (sections.approachTop >= sections.principlesTop) failures.push('Approach section overlaps principles section.')
      if (sections.principlesTop >= sections.contactTop) failures.push('Principles section overlaps contact section.')
    }

    await page.close()
  }
} finally {
  await browser.close()
}

failures.push(...consoleErrors)
if (failures.length) throw new Error(`Browser smoke test failed:\n- ${failures.join('\n- ')}`)
console.log('Browser smoke test passed at 320, 390, 768, 1440, 1920, 2560, and 3840px.')
