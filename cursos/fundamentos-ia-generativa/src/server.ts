import { buildApp } from './app'

buildApp().then((app) => {
  app.listen({ port: 3333, host: '0.0.0.0' })
})