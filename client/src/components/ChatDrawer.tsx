import { useState, useRef, useEffect } from "react";
import { X, Send, Bot, User, Minus } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { sendMessage } from "../services/chat.service";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
}

interface ChatDrawerProps {
  open: boolean;
  onClose: () => void;
}

const quickQuestions = [
  "Find PGs near my office",
  "Show apartments under ₹15,000",
  "Which areas are safest?",
  "Recommend places with metro access",
];

export default function ChatDrawer({
  open,
  onClose,
}: ChatDrawerProps) {
  const { user } = useAuth();

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: `Hi ${
        user?.name?.split(" ")[0] || "there"
      } 👋

I'm NxtStays AI.

I can help you find:
🏠 PGs & Apartments
📍 Places near your office
💰 Rentals within your budget
🚇 Metro-connected locations
⭐ Safe neighbourhoods

How can I help you today?`,
      sender: "bot",
    },
  ]);

  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim();

    if (!messageText || sending) return;

    const userMsg: Message = {
      id: Date.now(),
      text: messageText,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setSending(true);

    try {
      const data = await sendMessage(messageText);

      const botMsg: Message = {
        id: Date.now() + 1,
        text: data.message,
        sender: "bot",
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: "Sorry, I'm having trouble connecting right now. Please try again in a moment.",
          sender: "bot",
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!open) return null;

  return (
    <div className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] h-[560px] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col">

      {/* Header */}
      <div className="bg-maroon px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>

          <div>
            <h3 className="text-white font-semibold">
              NxtStays AI
            </h3>

            <p className="text-white/70 text-xs">
              Your Accommodation Assistant
            </p>
          </div>
        </div>

        <div className="flex gap-1">
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white p-1"
          >
            <Minus className="w-4 h-4" />
          </button>

          <button
            onClick={onClose}
            className="text-white/70 hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Chat */}
      <div className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-3">

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2 ${
              msg.sender === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            {msg.sender === "bot" && (
              <div className="w-7 h-7 rounded-full bg-maroon flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
            )}

            <div
              className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm whitespace-pre-line ${
                msg.sender === "user"
                  ? "bg-amber-200 text-black rounded-br-sm"
                  : "bg-white border border-gray-200 rounded-bl-sm shadow-sm text-gray-800"
              }`}
            >
              {msg.text}
            </div>

            {msg.sender === "user" && (
              <div className="w-7 h-7 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-gray-700" />
              </div>
            )}
          </div>
        ))}

        {sending && (
          <div className="flex gap-2">
            <div className="w-7 h-7 rounded-full bg-maroon flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>

            <div className="bg-white rounded-2xl rounded-bl-sm border border-gray-200 px-3 py-2 shadow-sm">
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Questions */}
      {messages.length === 1 && (
        <div className="bg-gray-50 border-t border-gray-200 p-3">

          <p className="text-xs text-gray-500 mb-2">
            Try asking:
          </p>

          <div className="flex flex-wrap gap-2">
            {quickQuestions.map((question) => (
              <button
                key={question}
                onClick={() => handleSend(question)}
                className="px-3 py-1.5 rounded-full text-xs border border-maroon/20 bg-white text-maroon hover:bg-amber-200 transition"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-gray-200 bg-white p-3">
        <div className="flex gap-2">

          <input
            type="text"
            placeholder="Ask about PGs, apartments, rent..."
            value={input}
            disabled={sending}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-maroon disabled:opacity-50"
          />

          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || sending}
            className="w-10 h-10 rounded-lg bg-maroon text-white flex items-center justify-center hover:bg-maroon-dark disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>

        </div>
      </div>
    </div>
  );
}