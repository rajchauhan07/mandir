import express from 'express'
const app = express(); app.use(express.json())
app.get('/health', (_, res) => res.json({ service: 'event', ok: true }))
// TODO: implement event routes
app.listen(4006, () => console.log('event-service :4006'))
