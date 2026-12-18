import express from 'express'
const app = express(); app.use(express.json())
app.get('/health', (_, res) => res.json({ service: 'user', ok: true }))
// TODO: implement user routes
app.listen(4002, () => console.log('user-service :4002'))
