import express from 'express'
import nodemailer from 'nodemailer'
const app = express(); app.use(express.json())
const mail = process.env.SMTP_HOST ? nodemailer.createTransport({ host: process.env.SMTP_HOST, port: 587, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } }) : null
app.get('/health', (_, res) => res.json({ service: 'notification', ok: true }))
app.post('/contact', async (req, res) => {
  const { name, phone, email, message } = req.body || {}
  if (!name || !phone || !email || !message) return res.status(400).json({ error: 'missing fields' })
  if (!mail) { console.log('contact (SMTP not set):', req.body); return res.json({ ok: true }) }
  await mail.sendMail({ from: process.env.SMTP_USER, to: 'info@padmavatipuridham.org', replyTo: email, subject: `Website query from ${name}`, text: `${message}\n\n${name} · ${phone} · ${email}` })
  res.json({ ok: true })
})
app.listen(4009, () => console.log('notification-service :4009'))
