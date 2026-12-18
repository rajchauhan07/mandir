import express from 'express'
import cors from 'cors'
import { createProxyMiddleware } from 'http-proxy-middleware'
const routes = [['auth','auth',4001],['users','user',4002],['temple','temple',4003],['bookings','booking',4004],['donations','donation',4005],['events','event',4006],['gallery','gallery',4007],['blogs','blog',4008],['notify','notification',4009],['search','search',4010],['audit','audit',4011],['admin','admin',4012]]
const app = express(); app.use(cors())
for (const [path, name, port] of routes) {
  const host = process.env.DOCKER ? `${name}-service` : 'localhost'
  app.use(createProxyMiddleware({ pathFilter: `/api/${path}`, target: `http://${host}:${port}`, changeOrigin: true, pathRewrite: { [`^/api/${path}`]: '' } }))
}
app.get('/health', (_, res) => res.json({ ok: true }))
app.listen(8080, () => console.log('gateway :8080'))
