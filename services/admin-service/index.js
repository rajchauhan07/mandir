import express from 'express'
const app = express(); app.use(express.json())
app.get('/health', (_, res) => res.json({ service: 'admin', ok: true }))
// TODO: implement admin routes
app.listen(4012, () => console.log('admin-service :4012'))
