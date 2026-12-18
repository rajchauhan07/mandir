import express from 'express'
const app = express(); app.use(express.json())
app.get('/health', (_, res) => res.json({ service: 'blog', ok: true }))
// TODO: implement blog routes
app.listen(4008, () => console.log('blog-service :4008'))
