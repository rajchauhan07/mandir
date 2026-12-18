import express from 'express'
const app = express(); app.use(express.json())
app.get('/health', (_, res) => res.json({ service: 'audit', ok: true }))
// TODO: implement audit routes
app.listen(4011, () => console.log('audit-service :4011'))
