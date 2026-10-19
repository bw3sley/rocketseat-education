import { StateGraph, START, END } from "@langchain/langgraph";
import { HumanMessage } from "@langchain/core/messages";
import fs from "node:fs";
import { State } from "./state";
import { orchestrator } from "./agents/orchestrator";
import { financial } from "./agents/financial";
import { scheduling } from "./agents/schedulling";
import { comms } from "./agents/comms";

const graph = new StateGraph(State)
    .addNode("orchestrator", orchestrator)
    .addNode("financial", financial)
    .addNode("scheduling", scheduling)
    .addNode("comms", comms)
    .addEdge(START, "orchestrator")
    .addConditionalEdges("orchestrator", (state: typeof State.State) => state.nextNode)
    .addEdge("financial", "orchestrator")
    .addEdge("scheduling", "orchestrator")
    .addEdge("comms", END)
    .compile();

async function main() {
    const result = await graph.invoke({
        messages: [new HumanMessage("Hello, I would like to get my bill!")],
    });

    console.log(result);

    const drawableGraph = await graph.getGraphAsync();
    const graphImage = await drawableGraph.drawMermaidPng();
    const graphArrayBuffer = await graphImage.arrayBuffer();

    fs.writeFileSync("./graph.png", new Uint8Array(graphArrayBuffer));
}

main().catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
});
