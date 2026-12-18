import express from 'express'
const app = express(); app.use(express.json())
app.get('/health', (_, res) => res.json({ service: 'gallery', ok: true }))
// TODO: implement gallery routes
app.listen(4007, () => console.log('gallery-service :4007'))
