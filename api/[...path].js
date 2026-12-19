import { createApp as createDonationApp } from '../services/donation-service/index.js'
import { createApp as createNotificationApp } from '../services/notification-service/index.js'

const donationApp = createDonationApp()
const notificationApp = createNotificationApp()

export default function handler(req, res) {
  const path = Array.isArray(req.query.path)
    ? req.query.path.join('/')
    : String(req.query.path || '')
  const [service, ...servicePath] = path.split('/').filter(Boolean)

  if (service === 'donations') {
    const query = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : ''
    req.url = `/${servicePath.join('/')}${query}`
    return donationApp(req, res)
  }

  if (service === 'notify') {
    const query = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : ''
    req.url = `/${servicePath.join('/')}${query}`
    return notificationApp(req, res)
  }

  return res.status(404).json({ error: 'API route not found.' })
}
