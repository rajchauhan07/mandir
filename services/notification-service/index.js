import express from 'express'
import nodemailer from 'nodemailer'
import { pathToFileURL } from 'node:url'

export function createApp({ env = process.env } = {}) {
  const app = express()
  app.use(express.json())
  const mail = env.SMTP_HOST
    ? nodemailer.createTransport({
        host: env.SMTP_HOST,
        port: Number(env.SMTP_PORT || 587),
        secure: env.SMTP_SECURE === 'true',
        auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
      })
    : null

  app.get('/health', (_, res) => res.json({ service: 'notification', ok: true }))
  app.post('/contact', async (req, res) => {
    const { name, phone, email, message } = req.body || {}
    if (!name || !phone || !email || !message) return res.status(400).json({ error: 'missing fields' })
    if (!mail) {
      console.log('contact (SMTP not set):', req.body)
      return res.json({ ok: true })
    }
    try {
      await mail.sendMail({
        from: env.SMTP_FROM || env.SMTP_USER,
        to: env.SMTP_TO || 'info@padmavatipuridham.org',
        replyTo: email,
        subject: `Website query from ${name}`,
        text: `${message}\n\n${name} · ${phone} · ${email}`,
      })
      return res.json({ ok: true })
    } catch (error) {
      console.error('Contact email delivery failed.')
      return res.status(502).json({ error: 'Could not send the message.' })
    }
  })

  return app
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const app = createApp()
  app.listen(4009, () => console.log('notification-service :4009'))
}
