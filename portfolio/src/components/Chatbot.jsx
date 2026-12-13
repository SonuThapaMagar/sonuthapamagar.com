import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Bot, Send } from "lucide-react";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

function Chatbot() {
  // Controls whether the chatbot window is visible.
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      content:
        "Hi! 👋 I'm Sonu's portfolio assistant. Ask me about his skills, projects, and experience.",
    },
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  const handleSendMessage = async () => {
    const question = input.trim();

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

      const data = await response.json();

      // Handle unsuccessful API responses.
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to get a response.");
      }

      // Display the chatbot's answer.
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          id: Date.now(),
          role: "assistant",
          content: data.answer,
        },
      ]);
    } catch (error) {
      console.error("Chatbot error:", error);

      // Display a friendly error message.
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          id: Date.now(),
          role: "assistant",
          content: error.message || "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Chatbot floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition hover:bg-blue-700"
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
      >
        {isOpen ? <X size={26} /> : <MessageCircle size={26} />}
      </button>

      {/* Chat window placeholder */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 z-50 flex h-[500px] w-[350px] flex-col overflow-hidden border-gray-700 bg-[#171212] text-white shadow-2xl">
          {/* Header */}
          <CardHeader className="flex flex-row items-center justify-between border-b border-gray-700 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600">
                <Bot size={22} />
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
                      className={`max-w-[85%] rounded-xl p-3 text-sm ${
                        message.role === "user"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-800 text-gray-100"
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                ))}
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
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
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
              onClick={handleSendMessage}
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
