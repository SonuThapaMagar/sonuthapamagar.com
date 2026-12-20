import { useEffect, useRef, useState } from "react";
import { X, Send } from "lucide-react";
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

  // Ref points to the bottom of the chat message area.
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // TypeScript now knows this state contains ChatMessage objects.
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

    // Prevent empty messages and duplicate requests.
    if (!question || isLoading) return;

    // Display the visitor's message immediately.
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
      // Send the question to our backend.
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      // Describe the expected response shape to TypeScript.
      const data = (await response.json()) as ChatApiResponse;

      // Handle unsuccessful API responses.
      if (!response.ok || !data.success || !data.answer) {
        throw new Error(data.message || "Unable to get a response.");
      }

      const answer = data.answer;
      // Display the chatbot's answer.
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

      // Safely handle unknown error types.
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";

      // Display a friendly error message.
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
      {/* Floating chatbot widget */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {/* Greeting bubble */}
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="rounded-xl border border-gray-200 bg-white px-5 py-4 text-sm text-gray-800 shadow-lg transition hover:shadow-xl"
          >
            Hi, how can I help you today?
          </button>
        )}

        {/* Chatbot avatar */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex h-16 w-16 items-center justify-center transition hover:scale-105"
          aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg">
              <X size={26} />
            </span>
          ) : (
            <img
              src={chatbotAvatar}
              alt="Chatbot assistant"
              className="h-full w-full object-contain"
            />
          )}

          {/* Thinking indicator */}
          {isLoading && (
            <span className="absolute right-0 top-0 flex h-4 w-4">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative h-4 w-4 rounded-full border-2 border-white bg-green-400" />
            </span>
          )}
        </button>
      </div>

      {/* Chat window */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 z-50 flex h-[500px] w-[350px] flex-col overflow-hidden border-gray-700 bg-[#171212] text-white shadow-2xl">
          {/* Header */}
          <CardHeader className="flex flex-row items-center justify-between border-b border-gray-700 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600">
                <img
                  src={chatbotAvatar}
                  alt="Chatbot assistant"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>

              <div>
                <CardTitle className="text-base text-white">
                  Chat with Sonu
                </CardTitle>
                <p className="text-xs text-green-400">Ask me about my work</p>
              </div>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
              className="text-gray-300 hover:text-white"
            >
              <X size={20} />
            </Button>
          </CardHeader>

          {/* Message area */}
          <CardContent className="min-h-0 flex-1 p-0">
            <ScrollArea className="h-full px-4 py-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`min-w-0 max-w-[85%] rounded-xl p-3 text-sm ${
                        message.role === "user"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-800 text-gray-100"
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
                  </div>
                ))}

                {/* Starter questions */}
                {messages.length === 1 && !isLoading && (
                  <div className="flex flex-wrap gap-2">
                    {STARTER_QUESTIONS.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => handleSendMessage(question)}
                        className="rounded-full border border-blue-500/50 px-3 py-1.5 text-left text-xs text-blue-300 transition hover:bg-blue-600/20"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                )}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="rounded-xl bg-gray-800 px-3 py-2 text-sm text-gray-300">
                      Thinking...
                    </div>
                  </div>
                )}
              </div>

              <div ref={messagesEndRef} />
            </ScrollArea>
          </CardContent>

          {/* Message input area */}
          <div className="flex items-center gap-2 border-t border-gray-700 p-3">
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
              placeholder="Ask me something..."
              className="h-10 flex-1 rounded-lg border border-gray-700 bg-gray-800 px-3 text-sm text-white outline-none placeholder:text-gray-400 focus:border-blue-500"
            />

            <Button
              size="icon"
              disabled={isLoading || !input.trim()}
              onClick={() => handleSendMessage()}
              className="h-10 w-10 shrink-0 bg-blue-600 text-white hover:bg-blue-700"
              aria-label="Send message"
            >
              <Send size={18} />
            </Button>
          </div>
        </Card>
      )}
    </>
  );
}

export default Chatbot;
