import express from 'express'
const app = express(); app.use(express.json())
app.get('/health', (_, res) => res.json({ service: 'auth', ok: true }))
// TODO: implement auth routes
app.listen(4001, () => console.log('auth-service :4001'))
