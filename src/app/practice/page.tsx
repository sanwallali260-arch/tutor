"use client";

import { useState } from "react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "ai";
}

export default function PracticePage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input) return;

    const newMessage: Message = {
      id: Date.now(),
      text: input,
      sender: "user",
    };

    setMessages([...messages, newMessage]);
    setInput("");

    // Mock AI response (later connect to AI API)
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          text: `🤖 AI Tutor: Great sentence! Try saying it in Spanish too.`,
          sender: "ai",
        },
      ]);
    }, 800);
  };

  return (
    <section className="max-w-2xl mx-auto p-6 border rounded-lg shadow bg-white">
      <h2 className="text-2xl font-bold mb-4 text-green-700 text-center">
        Practice Chat 💬
      </h2>

      <div className="h-64 overflow-y-auto border p-3 mb-4 rounded bg-gray-50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`mb-2 ${
              msg.sender === "user" ? "text-right" : "text-left"
            }`}
          >
            <span
              className={`inline-block px-3 py-2 rounded ${
                msg.sender === "user"
                  ? "bg-green-200 text-green-900"
                  : "bg-gray-200 text-gray-800"
              }`}
            >
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="border px-3 py-2 rounded w-full"
        />
        <button
          onClick={sendMessage}
          className="bg-green-700 text-white px-4 rounded hover:bg-green-800"
        >
          Send
        </button>
      </div>
    </section>
  );
}
