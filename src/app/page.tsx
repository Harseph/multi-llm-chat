"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const [provider, setProvider] = useState("OrcaRouter");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim() || loading) return;

    if (provider !== "OrcaRouter") {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: `${provider} is not connected yet. Please select OrcaRouter.`,
        },
      ]);
      return;
    }

    const userMessage: Message = {
      role: "user",
      content: input.trim(),
    };

    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: nextMessages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed.");
      }

      const assistantMessage: Message = {
        role: "assistant",
        content: data.message,
      };

      setMessages((current) => [...current, assistantMessage]);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong.";

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: `Error: ${message}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col p-6">
        <header className="border-b border-gray-800 pb-5">
          <h1 className="text-3xl font-bold">Multi-LLM Chat</h1>

          <p className="mt-2 text-gray-400">
            Open-source chat application supporting multiple LLM providers.
          </p>

          <div className="mt-4">
            <label className="mr-3 text-sm text-gray-400">
              Provider
            </label>

            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
              className="rounded-lg border border-gray-700 bg-gray-900 px-3 py-2"
            >
              <option>OrcaRouter</option>
              <option>OpenAI</option>
              <option>Anthropic</option>
              <option>Gemini</option>
            </select>
          </div>
        </header>

        <section className="flex-1 space-y-4 py-6">
          {messages.length === 0 && (
            <div className="mt-20 text-center text-gray-500">
              <p className="text-xl">Start a conversation</p>
              <p className="mt-2 text-sm">
                Current provider: {provider}
              </p>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={
                message.role === "user"
                  ? "ml-auto max-w-[75%] rounded-2xl bg-blue-600 p-4"
                  : "mr-auto max-w-[75%] rounded-2xl bg-gray-800 p-4"
              }
            >
              {message.content}
            </div>
          ))}

          {loading && (
            <div className="mr-auto rounded-2xl bg-gray-800 p-4 text-gray-400">
              OrcaRouter is thinking...
            </div>
          )}
        </section>

        <footer className="border-t border-gray-800 pt-4">
          <div className="flex gap-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something..."
              disabled={loading}
              className="min-h-14 flex-1 resize-none rounded-xl border border-gray-700 bg-gray-900 p-4 outline-none focus:border-gray-500 disabled:opacity-50"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
            />

            <button
              onClick={sendMessage}
              disabled={loading}
              className="rounded-xl bg-white px-6 font-semibold text-black hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send"}
            </button>
          </div>

          <p className="mt-2 text-center text-xs text-gray-600">
            Selected provider: {provider}
          </p>
        </footer>
      </div>
    </main>
  );
}