import fs from "node:fs";

const files = fs.readdirSync("./embeddings").map(file => `./embeddings/${file}`);

let embeddings = []

for (let file of files) {
    const fileJSON = JSON.parse(fs.readFileSync(file, "utf-8"));
    embeddings = embeddings.concat(fileJSON)
}

for (let embedding of embeddings) {
    embedding["number"] = parseInt(/\d+/g.exec(embedding.path))
    embedding["split"] = embedding["number"] < 500 ? "test" : "train"
    embedding["class"] = embedding["path"].includes("cat") ? "cat" : "dog"
}

fs.writeFileSync("./embeddings/embeddings.json", JSON.stringify(embeddings))