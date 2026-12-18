import express from 'express'
const app = express(); app.use(express.json())
app.get('/health', (_, res) => res.json({ service: 'booking', ok: true }))
// TODO: implement booking routes
app.listen(4004, () => console.log('booking-service :4004'))
