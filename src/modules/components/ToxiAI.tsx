"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

const quickActions = [
  {
    label: "Plan my day",
    icon: "☀️",
    prompt: "Help me plan my day",
  },
  {
    label: "What's urgent?",
    icon: "🔥",
    prompt: "What tasks should I prioritize?",
  },
  {
    label: "My productivity",
    icon: "📊",
    prompt: "Give me a productivity summary",
  },
  {
    label: "Create tasks",
    icon: "✨",
    prompt: "Help me create tasks for my project",
  },
];

export default function ToxiAI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "Hi! I'm Toxi AI 👋 I can help you plan your work, prioritize tasks, and keep your projects on track.",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  const generateResponse = (question: string) => {
    const text = question.toLowerCase();

    if (
      text.includes("urgent") ||
      text.includes("priority") ||
      text.includes("prioritize")
    ) {
      return "Based on your workload, I'd focus on your highest-impact tasks first. 🔥\n\n1. Finish the homepage redesign\n2. Review the client proposal\n3. Complete the API integration\n\nI'd recommend starting with the homepage while your focus is highest.";
    }

    if (
      text.includes("plan") ||
      text.includes("day") ||
      text.includes("schedule")
    ) {
      return "Here's a simple plan for today ☀️\n\n09:00 — Team standup\n09:30 — Deep work: Homepage redesign\n11:30 — Client communication\n13:00 — Lunch break\n14:00 — API integration\n16:00 — Review & wrap up\n\nYou have enough time for your important tasks without overloading your day.";
    }

    if (
      text.includes("productivity") ||
      text.includes("progress") ||
      text.includes("summary")
    ) {
      return "You're having a productive week! 📊\n\n✓ 42 tasks completed\n✓ 87% completion rate\n✓ 18h 32m focused work\n✓ 5 day productivity streak\n\nYour most productive period appears to be between 9 AM and 11 AM. I'd recommend protecting that time for deep work.";
    }

    if (
      text.includes("create") ||
      text.includes("task") ||
      text.includes("project")
    ) {
      return "Absolutely! ✨ Here's a suggested task breakdown:\n\n1. Define project requirements\n2. Create initial design\n3. Implement the main features\n4. Review with the team\n5. Test and prepare for launch\n\nYou can assign these to your team and add deadlines from your project board.";
    }

    return "I can help you organize your work, prioritize tasks, plan your day, and understand your team's productivity. Try asking me something like:\n\n“What's urgent today?”\n\nor\n\n“Help me plan my day.”";
  };

  const sendMessage = async (message?: string) => {
    const text = (message ?? input).trim();

    if (!text || isTyping) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    await new Promise((resolve) => setTimeout(resolve, 900));

    const assistantMessage: Message = {
      id: Date.now() + 1,
      role: "assistant",
      content: generateResponse(text),
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setIsTyping(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating AI Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open Toxi AI"
          className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 text-white shadow-[0_10px_40px_rgba(124,58,237,0.35)] transition-all duration-300 hover:scale-110 hover:shadow-[0_15px_50px_rgba(124,58,237,0.5)]"
        >
          <span className="absolute inset-0 rounded-full bg-purple-500 opacity-30 blur-xl transition-opacity group-hover:opacity-60" />

          <svg
            className="relative h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3l1.4 4.6a3 3 0 002 2L20 11l-4.6 1.4a3 3 0 00-2 2L12 19l-1.4-4.6a3 3 0 00-2-2L4 11l4.6-1.4a3 3 0 002-2L12 3z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 4v3M20.5 5.5h-3"
            />
          </svg>

          {/* Notification dot */}
          <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
        </button>
      )}

      {/* AI Panel */}
      {open && (
        <div className="fixed bottom-5 right-5 z-50 flex h-[min(680px,calc(100vh-40px))] w-[min(420px,calc(100vw-40px))] flex-col overflow-hidden rounded-3xl border border-white/60 bg-white shadow-[0_25px_100px_rgba(30,20,70,0.22)]">
          {/* Header */}
          <div className="relative overflow-hidden bg-gradient-to-br from-violet-700 via-purple-600 to-indigo-600 px-5 py-5 text-white">
            {/* Background glow */}
            <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute -bottom-16 left-10 h-32 w-32 rounded-full bg-fuchsia-400/20 blur-3xl" />

            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/15 backdrop-blur">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 3l1.4 4.6a3 3 0 002 2L20 11l-4.6 1.4a3 3 0 00-2 2L12 19l-1.4-4.6a3 3 0 00-2-2L4 11l4.6-1.4a3 3 0 00-2-2L4 11l4.6-1.4a3 3 0 002-2L12 3z"
                    />
                  </svg>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold tracking-tight">
                      Toxi AI
                    </h3>

                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider">
                      Beta
                    </span>
                  </div>

                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-white/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                    Ready to help
                  </div>
                </div>
              </div>

              <button
                onClick={() => setOpen(false)}
                aria-label="Close Toxi AI"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 6l12 12M18 6L6 18"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="min-h-0 flex-1 overflow-y-auto bg-[#fafaff] px-4 py-5">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  {message.role === "assistant" && (
                    <div className="mr-2 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-sm">
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 3l1.4 4.6a3 3 0 002 2L20 11l-4.6 1.4a3 3 0 00-2 2L12 19l-1.4-4.6a3 3 0 00-2-2L4 11l4.6-1.4a3 3 0 002-2L12 3z"
                        />
                      </svg>
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-6 ${
                      message.role === "user"
                        ? "rounded-br-md bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-sm"
                        : "rounded-tl-md border border-gray-100 bg-white text-gray-700 shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex items-center">
                  <div className="mr-2 flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600">
                    <svg
                      className="h-4 w-4 text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 3l1.4 4.6a3 3 0 002 2L20 11l-4.6 1.4a3 3 0 00-2 2L12 19l-1.4-4.6a3 3 0 00-2-2L4 11l4.6-1.4a3 3 0 002-2L12 3z"
                      />
                    </svg>
                  </div>

                  <div className="flex items-center gap-1 rounded-2xl rounded-tl-md border border-gray-100 bg-white px-4 py-3 shadow-sm">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-400 [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-400 [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-400" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="border-t border-gray-100 bg-white px-4 pt-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                Quick actions
              </span>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-none">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  onClick={() => sendMessage(action.prompt)}
                  disabled={isTyping}
                  className="flex shrink-0 items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-medium text-gray-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span>{action.icon}</span>
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="bg-white px-4 pb-4">
            <div className="flex items-center rounded-2xl border border-gray-200 bg-gray-50 p-1.5 transition focus-within:border-violet-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-500/10">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isTyping}
                placeholder="Ask Toxi anything..."
                className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-gray-800 outline-none placeholder:text-gray-400 disabled:cursor-not-allowed"
              />

              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || isTyping}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-sm transition hover:scale-105 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                aria-label="Send message"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 12h14M13 6l6 6-6 6"
                  />
                </svg>
              </button>
            </div>

            <p className="mt-2 text-center text-[10px] text-gray-400">
              Toxi AI can make mistakes. Check important information.
            </p>
          </div>
        </div>
      )}
    </>
  );
}