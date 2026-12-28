import { useEffect, useRef, useState } from "react";
import { X, Send, Sparkles } from "lucide-react";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

import chatbotAvatar from "../../../assets/chatbot-avatar.png.png";
import { MarkdownMessage } from "./MarkdownMessage";

import type { ChatApiResponse, ChatMessage } from "@/types/chat.types";
import { STARTER_QUESTIONS } from "@/constants/chat.constant";

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "Hi! 👋 I'm Sonu's portfolio assistant. Ask me about her skills, projects, and experience.",
    },
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  const handleSendMessage = async (text?: string) => {
    const question = (text ?? input).trim();

    if (!question || isLoading) return;

    setMessages((prevMessages) => [
      ...prevMessages,
      {
        id: Date.now(),
        role: "user",
        content: question,
      },
    ]);

    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      const data = (await response.json()) as ChatApiResponse;

      if (!response.ok || !data.success || !data.answer) {
        throw new Error(data.message || "Unable to get a response.");
      }
      const answer = data.answer;
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          id: Date.now(),
          role: "assistant",
          content: answer,
        },
      ]);
    } catch (error: unknown) {
      console.error("Chatbot error:", error);

      const errorMessage =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";

      setMessages((prevMessages) => [
        ...prevMessages,
        {
          id: Date.now(),
          role: "assistant",
          content: errorMessage,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating chatbot launcher */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="animate-in fade-in slide-in-from-bottom-2 rounded-2xl border border-white/10 bg-[#141724] px-4 py-3 text-left text-sm text-[#D9DCE8] shadow-xl transition-all hover:border-[#8C9CF9]/40 hover:bg-[#1D2132]"
          >
            <span className="block font-medium text-[#EEF0F6]">
              Have a question?
            </span>
            <span className="mt-1 block text-xs text-[#A5ABC0]">
              Chat with my portfolio assistant
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
          aria-expanded={isOpen}
          className="relative flex h-16 w-16 items-center justify-center rounded-full bg-transparent transition-transform duration-300 hover:scale-110"
        >
          {isOpen ? (
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-transparent text-[#D9DCE8] transition-colors hover:bg-white/10">
              <X size={26} />
            </span>
          ) : (
            <img
              src={chatbotAvatar}
              alt="Portfolio assistant"
              className="h-full w-full rounded-full bg-transparent object-contain drop-shadow-xl"
            />
          )}

          {isLoading && (
            <span className="absolute right-0 top-0 flex h-4 w-4">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative h-4 w-4 rounded-full border-2 border-[#0C0E18] bg-green-400" />
            </span>
          )}
        </button>
      </div>

      {/* Chat window */}
      {isOpen && (
        <Card className="fixed bottom-24 right-4 z-50 flex h-[min(580px,calc(100dvh-8rem))] w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0C0E18] text-[#EEF0F6] shadow-[0_20px_70px_rgba(0,0,0,0.5)] sm:right-6">
          {/* Chat header */}
          <CardHeader className="flex flex-row items-center justify-between border-b border-white/10 bg-[#141724] px-4 py-3.5">
            <div className="flex items-center gap-3">
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#1D2132]">
                <img
                  src={chatbotAvatar}
                  alt="Portfolio assistant"
                  className="h-full w-full rounded-full object-contain"
                />

                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#141724] bg-green-400" />
              </div>

              <div>
                <CardTitle className="text-sm font-semibold text-[#EEF0F6]">
                  Soi
                </CardTitle>

                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#A5ABC0]">
                  <Sparkles size={12} className="text-[#F7CD64]" />
                  Ask about my work and experience
                </p>
              </div>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
              className="h-8 w-8 rounded-lg text-[#A5ABC0] hover:bg-white/5 hover:text-[#EEF0F6]"
            >
              <X size={18} />
            </Button>
          </CardHeader>

          {/* Messages */}
          <CardContent className="min-h-0 flex-1 p-0">
            <ScrollArea className="h-full">
              <div className="space-y-5 py-5">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-end gap-2 ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {/* Assistant avatar - left side */}
                    {message.role === "assistant" && (
                      <img
                        src={chatbotAvatar}
                        alt="Assistant"
                        className="h-7 w-7 shrink-0 rounded-full object-contain"
                      />
                    )}

                    {/* Message bubble */}
                    <div
                      className={`min-w-0 max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                        message.role === "user"
                          ? "rounded-br-md bg-[#8C9CF9] text-[#0C0E18]"
                          : "rounded-bl-md border border-white/[0.06] bg-[#1D2132] text-[#D9DCE8]"
                      }`}
                    >
                      {message.role === "assistant" ? (
                        <MarkdownMessage content={message.content} />
                      ) : (
                        <p className="whitespace-pre-wrap break-words">
                          {message.content}
                        </p>
                      )}
                    </div>

                    {/* User avatar - right side */}
                    {message.role === "user" && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-[#D9DCE8]">
                        You
                      </div>
                    )}
                  </div>
                ))}

                {/* Suggested questions */}
                {messages.length === 1 && !isLoading && (
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-[#A5ABC0]">
                      Suggested questions
                    </p>

                    <div className="flex flex-col items-start gap-2">
                      {STARTER_QUESTIONS.map((question) => (
                        <button
                          key={question}
                          type="button"
                          onClick={() => handleSendMessage(question)}
                          className="rounded-xl border border-white/10 bg-[#141724] px-3 py-2 text-left text-xs text-[#D9DCE8] transition-colors hover:border-[#8C9CF9]/40 hover:bg-[#8C9CF9]/5 hover:text-[#B9C3FC]"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Typing indicator */}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-white/[0.06] bg-[#1D2132] px-4 py-3">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8C9CF9] [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8C9CF9] [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8C9CF9]" />
                      <span className="ml-1 text-xs text-[#A5ABC0]">
                        Thinking
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div ref={messagesEndRef} />
            </ScrollArea>
          </CardContent>

          {/* Input area */}
          <div className="border-t border-white/10 bg-[#141724] p-3">
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0C0E18] p-1.5 transition-colors focus-within:border-[#8C9CF9]/50">
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    handleSendMessage();
                  }
                }}
                disabled={isLoading}
                maxLength={1000}
                placeholder="Ask me something..."
                aria-label="Type your message"
                className="h-9 min-w-0 flex-1 bg-transparent px-2 text-sm text-[#EEF0F6] outline-none placeholder:text-[#A5ABC0] disabled:opacity-50"
              />

              <Button
                size="icon"
                disabled={isLoading || !input.trim()}
                onClick={() => handleSendMessage()}
                aria-label="Send message"
                className="h-9 w-9 shrink-0 rounded-lg bg-[#8C9CF9] text-[#0C0E18] transition-colors hover:bg-[#B9C3FC] disabled:bg-[#2A2E41] disabled:text-[#A5ABC0]"
              >
                <Send size={17} />
              </Button>
            </div>

            <p className="mt-2 text-center text-[10px] text-[#A5ABC0]">
              Portfolio assistant · Answers based on Sonu's information
            </p>
          </div>
        </Card>
      )}
    </>
  );
}

export default Chatbot;
