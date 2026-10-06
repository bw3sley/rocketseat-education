import fs from "node:fs";

import { cos_sim, pipeline } from "@huggingface/transformers";

const embedder = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", { dtype: "q8" })

async function getEmbedding(texts) {
    return embedder(texts, { pooling: "mean", normalize: true }).then(tensor => tensor.tolist())
}

const movies = JSON.parse(fs.readFileSync("../movies.json"))

const movieTexts = []

for (let movie of movies) {
    movieTexts.push(JSON.stringify(movie))
}

const embeddings = await getEmbedding(movieTexts);

for (let counter = 0; counter < movies.length; counter++) {
    movies[counter]["embedding"] = embeddings[counter]
}

const query = "A movie about space an aliens";

const queryEmbedding = (await getEmbedding(query))[0]

for (let movie of movies) {
    movie["similarity"] = cos_sim(queryEmbedding, movie["embeddings"])
}

movies.sort((a, b) => {
    if (a.similarity > b.similarity) {
        return 1
    }

    else {
        return -1
    }
})

console.log(movies)