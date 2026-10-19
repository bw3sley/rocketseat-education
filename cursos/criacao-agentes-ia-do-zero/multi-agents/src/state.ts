import { BaseMessage } from "@langchain/core/messages";
import { Annotation } from "@langchain/langgraph";

export const State = Annotation.Root({
    nextNode: Annotation<string>,
    messages: Annotation<BaseMessage[]>({
        reducer: (current, output) => current.concat(output),
        default: () => []
    })
})