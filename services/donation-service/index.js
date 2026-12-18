import express from 'express'
import { rateLimit } from 'express-rate-limit'
import { pathToFileURL } from 'node:url'
import { donationOptions, DonationValidationError, validateDonationRequest } from './catalog.js'
import { CashfreeApiError, createCashfreeOrder, fetchCashfreeOrder, getCashfreeConfig } from './cashfree.js'

export function createApp({ env = process.env, fetchImpl = fetch } = {}) {
  const app = express()
  const config = getCashfreeConfig(env)
  app.set('trust proxy', 1)
  app.use(express.json({ limit: '16kb' }))

  const checkOrigin = (req, res, next) => {
    const origin = req.get('origin')
    if (origin && !config.allowedOrigins.includes(origin)) {
      return res.status(403).json({ error: 'This website is not allowed to start a donation.' })
    }
    next()
  }
  const orderLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 8,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many payment attempts. Please wait a few minutes and try again.' },
  })
  const statusLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 30,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many status checks. Please wait and try again.' },
  })

  app.get('/health', (_req, res) => res.json({ service: 'donation', ok: true }))
  app.get('/options', (_req, res) => {
    res.set('Cache-Control', 'no-store')
    res.json({
      options: donationOptions,
      checkoutMode: config.mode,
      paymentsEnabled: config.paymentsEnabled,
    })
  })

  app.post('/orders', checkOrigin, orderLimiter, async (req, res) => {
    let donation
    try {
      donation = validateDonationRequest(req.body)
    } catch (error) {
      if (error instanceof DonationValidationError) return res.status(400).json({ error: error.message })
      console.error('Donation request validation failed.')
      return res.status(500).json({ error: 'The donation request could not be processed.' })
    }
    if (!config.paymentsEnabled) {
      return res.status(503).json({ error: 'Online payments are not configured. Please use the offline donation instructions.' })
    }

    try {
      const order = await createCashfreeOrder(donation, config, fetchImpl)
      res.set('Cache-Control', 'no-store')
      return res.status(201).json(order)
    } catch (error) {
      if (error instanceof CashfreeApiError) {
        console.error(`Cashfree order creation failed (status ${error.status}).`)
        return res.status(502).json({ error: 'Cashfree could not create the payment. Please try again or use the offline donation instructions.' })
      }
      console.error('Cashfree order creation failed unexpectedly.')
      return res.status(502).json({ error: 'Could not create the payment. Please try again or use the offline donation instructions.' })
    }
  })

  app.get('/orders/:orderId', checkOrigin, statusLimiter, async (req, res) => {
    if (!/^dn_[a-f0-9]{32}$/.test(req.params.orderId)) {
      return res.status(400).json({ error: 'Invalid payment order ID.' })
    }
    if (!config.paymentsEnabled) {
      return res.status(503).json({ error: 'Payment verification is not configured.' })
    }

    try {
      const order = await fetchCashfreeOrder(req.params.orderId, config, fetchImpl)
      res.set('Cache-Control', 'no-store')
      return res.json(order)
    } catch (error) {
      if (error instanceof CashfreeApiError) {
        console.error(`Cashfree payment verification failed (status ${error.status}).`)
        return res.status(502).json({ error: 'Could not verify the payment status. Please retry.' })
      }
      console.error('Cashfree payment verification failed unexpectedly.')
      return res.status(502).json({ error: 'Could not verify the payment status. Please retry.' })
    }
  })

  app.use((error, _req, res, _next) => {
    if (error instanceof SyntaxError && 'body' in error) {
      return res.status(400).json({ error: 'Invalid JSON request.' })
    }
    console.error('Donation service request failed.')
    return res.status(500).json({ error: 'The donation service could not process this request.' })
  })

  return app
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const app = createApp()
  const port = Number(process.env.PORT || 4005)
  app.listen(port, '0.0.0.0', () => console.log(`donation-service :${port}`))
}
