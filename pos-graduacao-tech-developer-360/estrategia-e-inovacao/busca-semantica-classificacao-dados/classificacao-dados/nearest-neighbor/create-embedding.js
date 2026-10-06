const { pipeline } = require("@huggingface/transformers");

import fs from "node:fs";

const imgEmbedder = await pipeline("image-feature-extraction", "Xenova/clip-vit-base-patch32", { dtype: "fp32" });

async function embedImg(imgs) {
    return imgEmbedder(imgs, { pooling: "cls", normalize: true }).then(tensor => tensor.tolist())
}

const images = fs.readdirSync("./train").map(file => `./train/${file}`);

let startIndex = 0

while (startIndex < images.length) {
    let endIndex = startIndex + 100;

    console.log(`Embedding images from ${startIndex} to ${endIndex}`);

    let imgsToEmbed = images.slice(startIndex, endIndex); 

    const embeddings = await embedImg(imgsToEmbed);
    const output = []

    for (let i = 0; i < embeddings.length; i++) {
        output.push({
            path: images[i + startIndex],
            embedding: embeddings[i]
        })
    }

    fs.writeFileSync(`./embeddings/embedding-${startIndex}-${endIndex}.json`, JSON.stringify(output));

    startIndex = endIndex;
}