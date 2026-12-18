import express from 'express'
const app = express(); app.use(express.json())
app.get('/health', (_, res) => res.json({ service: 'search', ok: true }))
// TODO: implement search routes
app.listen(4010, () => console.log('search-service :4010'))
