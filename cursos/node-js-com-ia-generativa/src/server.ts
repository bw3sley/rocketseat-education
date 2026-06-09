import fastify from "fastify"
import fastifyCors from "@fastify/cors"
import { env } from "./env"
import { serializerCompiler, validatorCompiler, type ZodTypeProvider } from "fastify-type-provider-zod"
import { generateRoute } from "./http/generate-route"
import { embeddingsRoute } from "./http/embeddings-route"
import { processEmbeddingsRoute } from "./http/process-embeddings-route"
import { cartRoute } from "./http/cart-route"
import { responseRoute } from "./http/response-route"
import { uploadFileRoute } from "./http/upload-file-route"
import { vectorStoreRoute } from "./http/vector-store-route"
import { embeddingsBatchRoute } from "./http/embeddings-batch-route"
import { cartChunksRoute } from "./http/cart-chunks-route"

const app = fastify().withTypeProvider<ZodTypeProvider>()

app.register(fastifyCors, { origin: "*" })

app.setSerializerCompiler(serializerCompiler)
app.setValidatorCompiler(validatorCompiler)

app.register(generateRoute)
app.register(embeddingsRoute)
app.register(processEmbeddingsRoute)
app.register(cartRoute)
app.register(responseRoute)
app.register(uploadFileRoute)
app.register(vectorStoreRoute)
app.register(embeddingsBatchRoute)
app.register(cartChunksRoute)

app.listen({ port: env.PORT, host: "0.0.0.0" }).then(() => console.log(`🔥 HTTP server running at http://localhost:${env.PORT}`))
