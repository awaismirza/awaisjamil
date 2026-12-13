import { appSwitch } from '../src/data/product-sites/appSwitch.js'

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const escape = (text) => String(text).replace(/[&<>"']/g, (character) => entities[character])

// The App Switch overview (app-switch/index.html) is a standalone page. Its download link, version and
// purchase note come from the product data, so a release changes them in one place.
export function appSwitchTokens() {
  const url = appSwitch.download.url
  const version = url.match(/App-Switch-([\d.]+)-arm64\.dmg$/)?.[1]
  if (!version) throw new Error(`Cannot read the App Switch version from ${url}`)
  const unlimited = appSwitch.pricing.plans.find((plan) => plan.name === 'Unlimited')
  return {
    '%AS_DOWNLOAD%': url,
    '%AS_VERSION%': version,
    '%AS_UNLIMITED_NOTE%': unlimited.description,
  }
}

export function appSwitchPage() {
  return {
    name: 'app-switch-page',
    transformIndexHtml: {
      order: 'pre',
      handler(html, { filename }) {
        if (!filename.replaceAll('\\', '/').endsWith('/app-switch/index.html')) return html
        let out = html
        for (const [token, value] of Object.entries(appSwitchTokens())) out = out.replaceAll(token, escape(value))
        const left = out.match(/%AS_[A-Z_]+%/)
        if (left) throw new Error(`Unknown App Switch page token ${left[0]}`)
        return out
      },
    },
  }
}
