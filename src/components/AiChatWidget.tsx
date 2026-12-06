
"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm Tynexwave AI. I can help you explore our services, understand technology or discuss your project ideas. What can I help you with?",
    },
  ]);

  
async function sendMessage() {
  const text = input.trim();

  if (!text || loading) return;

  const updatedMessages: Message[] = [
    ...messages,
    { role: "user", content: text },
  ];

  const assistantIndex = updatedMessages.length;

  setMessages([
    ...updatedMessages,
    { role: "assistant", content: "" },
  ]);

  setInput("");
  setLoading(true);

  try {
    const response = await fetch("/api/ai-chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: updatedMessages.slice(1),
      }),
    });

    if (!response.ok) {
      const data = await response.json();

      throw new Error(
        data.error || "Unable to get a response."
      );
    }

    if (!response.body) {
      throw new Error("No response stream received.");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    let fullReply = "";

    while (true) {
      const { value, done } = await reader.read();

      if (done) break;

      fullReply += decoder.decode(value, { stream: true });

      setMessages((previous) =>
        previous.map((message, index) =>
          index === assistantIndex
            ? { ...message, content: fullReply }
            : message
        )
      );
    }

    fullReply += decoder.decode();

    if (!fullReply.trim()) {
      throw new Error("The AI returned an empty response.");
    }
  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : "Something went wrong. Please try again.";

    setMessages((previous) =>
      previous.map((message, index) =>
        index === assistantIndex
          ? { ...message, content: errorMessage }
          : message
      )
    );
  } finally {
    setLoading(false);
  }
}


  return (
    <>
      <button
        className="ai-chat-launcher"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
      >
        {isOpen ? "×" : "✦"}
      </button>

      {isOpen && (
        <section className="ai-chat-window">
          <header className="ai-chat-header">
            <div>
              <strong>Tynexwave AI</strong>
              <span>● Online assistant</span>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </header>

          <div className="ai-chat-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`ai-message ${message.role}`}
              >
                {message.content}
              </div>
            ))}

            {loading &&
  messages[messages.length - 1]?.content === "" && (
    <div className="ai-message assistant">
      <span className="typing-indicator">
        Tynexwave AI is typing
        <span>.</span>
        <span>.</span>
        <span>.</span>
      </span>
    </div>
  )}
          </div>

          <div className="ai-chat-input">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") sendMessage();
              }}
              placeholder="Ask me anything..."
              disabled={loading}
              maxLength={2000}
            />

            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              ➤
            </button>
          </div>
        </section>
      )}
    </>
  );
}
