const baseUrl = (process.env.SMOKE_URL ?? 'http://127.0.0.1:3000/').replace(/\/?$/, '/')
const failures = []

const fetchWithRetry = async (path) => {
  let lastError
  for (let attempt = 0; attempt < 20; attempt += 1) {
    try {
      return await fetch(new URL(path, baseUrl))
    } catch (error) {
      lastError = error
      await new Promise((resolve) => setTimeout(resolve, 250))
    }
  }
  throw lastError
}

const request = async (path) => {
  const response = await fetchWithRetry(path)
  return { response, body: await response.text() }
}

const isNginx = !!process.env.SMOKE_NGINX
const home = await request('/')
if (home.response.status !== 200) failures.push(`Home returned ${home.response.status}.`)
if (isNginx && !home.response.headers.get('cache-control')?.includes('no-cache')) failures.push('Home must use no-cache.')
if (!home.body.includes('id="hero-title"')) failures.push('Home response is not prerendered.')
if (!home.body.includes('id="top"')) failures.push('Home root container is missing.')

const robots = await request('/robots.txt')
if (robots.response.status !== 200 || !robots.body.includes('Sitemap: https://kankala.net/sitemap.xml')) failures.push('robots.txt is unavailable or invalid.')

const sitemap = await request('/sitemap.xml')
if (sitemap.response.status !== 200 || !sitemap.body.includes('<loc>https://kankala.net/</loc>')) failures.push('sitemap.xml is unavailable or invalid.')

const favicon = await fetchWithRetry('/favicon.svg')
if (favicon.status !== 200 || favicon.headers.get('content-type') !== 'image/svg+xml') failures.push('favicon.svg response has the wrong type.')

if (isNginx) {
  const unknown = await fetchWithRetry('/not-found-regression-check')
  if (unknown.status !== 404) failures.push(`Unknown route returned ${unknown.status}, expected 404.`)
}

if (failures.length) throw new Error(`Server smoke test failed:\n- ${failures.join('\n- ')}`)
console.log('Server smoke test passed for prerendering, crawler files, and favicon.')
