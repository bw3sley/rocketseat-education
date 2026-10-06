import { cos_sim } from "@huggingface/transformers"
import fs from "node:fs"

const embeddings = JSON.parse(fs.readFileSync("./embeddings.json", "utf-8"))

const trainEmbeddings = embeddings.filter(embedding => embedding.split === "train")
const testEmbeddings = embeddings.filter(embedding => embedding.split === "test")

function compare(testEmbedding) {
    let distances = []

    for (let trainEmbedding of trainEmbeddings) {
        const distance = cos_sim(testEmbedding.embedding, trainEmbedding.embedding)
        
        distances.push({ distance, class: trainEmbedding.class })
    }

    return distances
}

function getKNearestNeighbors(distances, k) {
    const sortedDistances = distances.sort((a, b) => {
        if (a.distance > b.distance) {
            return -1;
        }
        
        return 1;
    })

    return sortedDistances.slice(0, k)
}

function countClasses(knn) {
    const classCounts = {}

    for (let neighbor of knn) {
        classCounts[neighbor.class] = classCounts[neighbor.class] ? classCounts[neighbor.class] + 1 : 1
    }

    return classCounts
}

function getMaxClass(classCount) {
    let maxClass = null, maxClassCount = 0;

    for (let className in classCount) {
        if (classCount[className] > maxClassCount) {
            maxClass = className
            maxClassCount = classCount[className]
        }
    }

    return maxClass
}

function knnClassifier(testEmbedding, k) {
    const distances = compare(testEmbedding)
    const knn = getKNearestNeighbors(distances, k)
    const classCount = countClasses(knn)
    const predictedClass = getMaxClass(classCount)

    return predictedClass
}

function calculateAccuracy(results) {
    let correct = 0

    for (let result of results) {
        if (result.predictedClass === result["trueClass"]) {
            correct++
        }
    }

    return correct / results.length
}

let predictedClasses = []

for (let testEmbedding of testEmbeddings) {
    const predictedClass = knnClassifier(testEmbedding, 5)

    predictedClasses.push({
        path: testEmbedding["path"],
        predictedClass,
        trueClass: testEmbedding["class"]
    })
}

console.log(calculateAccuracy(predictedClasses))

console.log(predictedClasses.filter(result => result.predictedClass !== result["trueClass"])[0])