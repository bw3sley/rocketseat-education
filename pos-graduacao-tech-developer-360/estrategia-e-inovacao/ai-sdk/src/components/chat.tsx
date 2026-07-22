"use client";

import { Bot, User2 } from "lucide-react";
import { ChatScrollToBottomButton } from "./chat-scroll-to-bottom-button";
import { useEffect, useRef, useState } from "react";
import { MessageInput } from "./message-input";
import { Markdown } from "./markdown";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, getToolName, isToolUIPart } from "ai";
import { ToolLoading } from "./tool-loading";
import { GithubProfile, type GithubUser } from "./github-profile";

function getMessageText(message: {
  parts?: Array<{ type: string; text?: string }>;
  content?: string;
}) {
  const partsText = message.parts
    ?.map(part => part.type === "text" ? part.text ?? "" : "")
    .join("")

  if (partsText && partsText.trim()) {
    return partsText
  }

  return message.content ?? ""
}

export function Chat() {
  const [input, setInput] = useState("");

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/ai" }),
  })

  function handleSubmit() {
    const text = input.trim();

    if (!text) {
      return;
    }

    sendMessage({ text })
    setInput("")
  }

  function handleInputChange(event: React.ChangeEvent<HTMLTextAreaElement>) {
    setInput(event.target.value)
  }

  const containerRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "instant",
      });
    }
  }, []);

  // useEffect(() => {
  //   if (messages.length > 0 && status === 'streaming' && containerRef.current) {
  //     containerRef.current.scrollTo({
  //       top: containerRef.current.scrollHeight,
  //       behavior: "smooth",
  //     })
  //   }
  // }, [
  //   messages,
  //   status,
  // ])

  return (
    <>
      <div className="flex-1 relative">
        <div
          ref={containerRef}
          className="space-y-6 absolute inset-0 overflow-y-scroll scrollbar scrollbar-thumb-rounded-full scrollbar-thumb-zinc-900 scrollbar-track-transparent"
        >
          {messages.map(message => {
            const text = getMessageText(message as typeof message & { content?: string })

            return (
              <div key={message.id} className="flex items-start gap-3">
                {message.role === 'user' && (
                  <div className="size-7 rounded-md bg-zinc-900 flex items-center justify-center">
                    <User2 className="size-4 text-zinc-100" />
                  </div>
                )}

                {message.role === 'assistant' && (
                  <div className="size-7 rounded-md bg-zinc-900 flex items-center justify-center">
                    <Bot className="size-4 text-zinc-400" />
                  </div>
                )}

                <div className="flex flex-col gap-4">
                  {text && (
                    <div className="flex-1 prose prose-invert prose-zinc prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg prose-h4:text-base prose-h5:text-sm prose-h6:text-xs">
                      <Markdown>{text}</Markdown>
                    </div>
                  )}

                  {message.parts.map(part => {
                    if (!isToolUIPart(part)) {
                      return null
                    }

                    const toolName = getToolName(part)

                    if (part.state === 'input-available') {
                      switch (toolName) {
                        case 'githubProfile':
                          return <ToolLoading key={part.toolCallId} text="Carregando informacoes do GitHub..." />
                        case 'fetchHTTP':
                          return <ToolLoading key={part.toolCallId} text="Realizando requisicao HTTP..." />
                      }
                    }

                    if (part.state === 'output-available') {
                      switch (toolName) {
                        case 'githubProfile':
                          return <GithubProfile key={part.toolCallId} user={part.output as GithubUser}></GithubProfile>
                      }
                    }

                    return null
                  })}
                </div>
              </div>
            )
          })}

          <div ref={bottomRef} />
        </div>

        <ChatScrollToBottomButton
          containerRef={containerRef}
          scrollRef={bottomRef}
        />
      </div>

      <MessageInput
        disabled={status === "streaming" || status === "submitted"}
        value={input}
        onValueChange={handleInputChange}
        onSubmit={handleSubmit}
      />
    </>
  );
}
