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
      sections: ['services', 'approach', 'contact'].filter((id) => document.getElementById(id)).length,
      inquiryHref: document.querySelector('.contact-link')?.getAttribute('href'),
      careerHref: [...document.querySelectorAll('.site-header nav a')].find((link) => link.textContent === '경력')?.href,
    }))
    if (initial.overflow > 1) failures.push(`${width}px document overflows by ${initial.overflow}px.`)
    if (initial.h1 !== 1) failures.push(`${width}px rendered ${initial.h1} h1 elements, expected 1.`)
    if (initial.sections !== 3) failures.push(`${width}px is missing a required section.`)
    if (!initial.inquiryHref?.startsWith('mailto:')) failures.push(`${width}px is missing the email inquiry link.`)
    if (initial.careerHref !== 'https://portfolio.kankala.net/') failures.push(`${width}px career navigation does not link to the portfolio.`)

    if (width === 320 || width === 390) {
      const mobileBar = await page.evaluate(() => {
        const bar = document.querySelector('.mobile-contact')
        if (!bar) return null
        const rect = bar.getBoundingClientRect()
        return { display: getComputedStyle(bar).display, height: rect.height, href: bar.getAttribute('href') }
      })
      if (!mobileBar || mobileBar.display === 'none') failures.push(`${width}px mobile CTA bar is not visible.`)
      if (mobileBar && mobileBar.height < 56) failures.push(`${width}px mobile CTA bar is too small: ${mobileBar.height}px.`)
      if (mobileBar?.href !== '#contact') failures.push(`${width}px mobile CTA does not link to the inquiry section.`)
    }

    if (width === 390) {
      const loadedOnEntry = await page.evaluate(() =>
        performance.getEntriesByType('resource').some(({ name }) => name.endsWith('.wasm')),
      )
      if (loadedOnEntry) failures.push('The operations module loaded before interaction.')

      const wasmResponse = page.waitForResponse((response) => response.url().endsWith('.wasm') && response.ok())
      await page.click('.ops-demo__actions button[aria-pressed="false"]')
      await wasmResponse
      await page.waitForFunction(() =>
        document.querySelector('.ops-demo__status')?.textContent === '배포 완료 · 새 버전이 요청을 처리합니다.',
      )
    }

    if (width === 1440) {
      const sections = await page.evaluate(() => {
        const approach = document.getElementById('approach')
        const services = document.getElementById('services')
        const contact = document.getElementById('contact')
        return {
          approachTop: approach?.getBoundingClientRect().top ?? 0,
          servicesTop: services?.getBoundingClientRect().top ?? 0,
          contactTop: contact?.getBoundingClientRect().top ?? 0,
        }
      })
      if (sections.servicesTop >= sections.approachTop) failures.push('Services must appear before the approach section.')
      if (sections.approachTop >= sections.contactTop) failures.push('Approach must appear before the inquiry section.')
    }

    await page.close()
  }
} finally {
  await browser.close()
}

failures.push(...consoleErrors)
if (failures.length) throw new Error(`Browser smoke test failed:\n- ${failures.join('\n- ')}`)
console.log('Browser smoke test passed at 320, 390, 768, 1440, 1920, 2560, and 3840px.')
