import express from 'express'
const app = express(); app.use(express.json())
app.get('/health', (_, res) => res.json({ service: 'temple', ok: true }))
// TODO: implement temple routes
app.listen(4003, () => console.log('temple-service :4003'))
