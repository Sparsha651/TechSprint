"use client";

import { useState, useRef, useEffect } from "react";
import Navbar from "@/components/common/navbar";
export default function AIAssistantPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  async function sendMessage(e) {
    e.preventDefault();

    const text = input.trim();

    if (!text || loading) return;

    const updatedMessages = [
      ...messages,
      { role: "user", text },
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);
    setError("");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 45000);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
        }),
        signal: controller.signal,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Gemini could not process your request."
        );
      }

      if (!data.reply) {
        throw new Error("Gemini returned an empty response.");
      }

      setMessages([
        ...updatedMessages,
        { role: "model", text: data.reply },
      ]);

    } catch (err) {
      if (err.name === "AbortError") {
        setError(
          "The request took too long. Please try again."
        );
      } else {
        setError(
          err.message || "Unable to connect to AI Assistant."
        );
      }
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  }

  function clearChat() {
    if (loading) return;

    setMessages([]);
    setInput("");
    setError("");
  }

  return (
    <main className="ai-assistant-page">
      <div className="ai-assistant-header">
        <h1>AI Assistant</h1>
        <p>Your intelligent real estate assistant</p>
      </div>

      <div className="ai-chat-container">

        <div className="ai-chat-top">
          <div>
            <h2>AcreAura AI</h2>
            <span className="ai-status">
              <span className="ai-status-dot"></span>
              AI Assistant
            </span>
          </div>

          <button
            type="button"
            className="ai-clear-button"
            onClick={clearChat}
            disabled={loading || messages.length === 0}
          >
            Clear Chat
          </button>
        </div>

        <div className="ai-messages">

          {messages.length === 0 && (
            <div className="ai-welcome">
              <div className="ai-icon">✧</div>
              <h2>Hello! Welcome to AcreAura AI</h2>
              <p>
                I can help you with property searches,
                buying, selling and real estate-related questions.
              </p>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`ai-message ${
                message.role === "user"
                  ? "user-message"
                  : "model-message"
              }`}
            >
              <div className="ai-message-label">
                {message.role === "user" ? "You" : "AcreAura AI"}
              </div>

              <div className="ai-message-bubble">
                {message.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="ai-message model-message">
              <div className="ai-message-label">
                AcreAura AI
              </div>
              <div className="ai-message-bubble ai-typing">
                Thinking...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />

        </div>

        {error && (
          <p className="ai-error">{error}</p>
        )}

        <form className="ai-input-area" onSubmit={sendMessage}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything about real estate..."
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
          >
            {loading ? "..." : "Send"}
          </button>
        </form>
<Navbar />
      </div>
    </main>
  );
}