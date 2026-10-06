import { pipeline, cos_sim } from "@huggingface/transformers";

const embedder = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", { dtype: "q8" })

const imgEmbedder = await pipeline("image-feature-extraction", "Xenova/clip-vit-base-patch32", { dtype: "q8" })

async function embedText(text) {
    return embedder(text, { polling: "mean", normalize: true }).then(tensor => tensor.tolist()[0]);
}

console.log(cos_sim(await embedText("king"), await embedText("queen")));
console.log(cos_sim(await embedText("king"), await embedText("women")));

async function embedImg(img) {
    return imgEmbedder(img, { polling: "cls", normalize: true }).then(tensor => tensor.tolist()[0]);
}

const babyHippo = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFMCMUCzPQoViRuhstBymkOl2NbcUNXnRusG5YptPWOA&s=10"

const babyHippo2 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpKBK7jSazCyeyIcJpchlFMrQZSyeiy1abTXKAwfVNSQ&s"

const cat = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR252PzgqHtjavvRirGeJAWg4A-hc38XX0Tkg9ZALPLkQ&s"

const train = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4dH9BgLAcfyq1Ouq3pf7fPYOL1qZPjE0Ar8EIv2kTCw&s"

console.log(cos_sim(await embedImg(babyHippo), await embedImg(babyHippo2)));
console.log(cos_sim(await embedImg(babyHippo), await embedImg(cat)));

console.log(cos_sim(await embedImg(babyHippo), await embedImg(train)));