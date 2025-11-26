import React, { useEffect, useRef, useState } from "react";
import { Menu, User, FileText, Settings } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { motion } from "framer-motion";
import { addMessage, getAllMessages } from "../db/db";
import { FaCopy, FaRegCopy, FaRegCopyright } from "react-icons/fa";
import Sidebar from "./Sidebar/Sidebar";

export default function ChatUI() {
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Load saved messages
  useEffect(() => {
    (async () => {
      const saved = await getAllMessages();
      setChat(saved || []);
    })();
  }, []);

  // Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, typing]);

  const send = async () => {
    if (!input.trim()) return;

    const u = { role: "user", content: input };
    setChat((prev) => [...prev, u]);
    await addMessage(u);
    setInput("");

    setTyping(true);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: u.content }),
      });

      const data = await res.json();

      setTimeout(async () => {
        const bot = { role: "bot", content: data.reply };
        setChat((prev) => [...prev, bot]);
        await addMessage(bot);
        setTyping(false);
      }, 700);
    } catch (err) {
      const bot = { role: "bot", content: "⚠️ Error while contacting server." };
      setChat((prev) => [...prev, bot]);
      await addMessage(bot);
      setTyping(false);
    }
  };

  const md = {
    p: (props) => <p className="leading-relaxed">{props.children}</p>,
    strong: (props) => <strong>{props.children}</strong>,
    em: (props) => <em>{props.children}</em>,
    code: ({ inline, children }) =>
      inline ? (
        <code className="bg-gray-800 px-1 rounded">{children}</code>
      ) : (
        <pre className="bg-gray-900 p-2 rounded mt-2 overflow-auto">
          <code>{children}</code>
        </pre>
      ),
  };

  return (
    <div className="h-screen w-full bg-[#031221] text-white flex">

      {/* Sidebar */}
    <Sidebar/>

      {/* Chat Area */}
      <main className="flex-1 flex flex-col bg-[#04182f] border-l border-[#0a2e52] shadow-[0_0_32px_#00a8ff50]">

        {/* Header */}
        <header className="px-12 py-2 flex justify-between items-center border-b border-[#0a2e52]">
          <h1 className="text-5xl font-semibold tracking-wide">J.K GPT</h1>
          <div className="p-4 rounded-full bg-[#052238] shadow-[0_0_18px_#00a8ff] cursor-pointer">
            <User className="text-[#00a8ff]" size={16} />
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 px-14 py-9 flex flex-col gap-7 overflow-y-auto scrollbar-hide">
          {chat.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={` relative px-8 py-5 max-w-[75%] rounded-xl text-[14px] text-gray-300 leading-relaxed tracking-wide text-left
                  ${
                    m.role === "bot"
                      ? "bg-[#052238] shadow-[0_0_12px_#00a8ff50]"
                      : "self-end bg-[#052238] border border-[#00a8ff90] shadow-[0_0_12px_#00a8ff70]"
                  }`}
              >
              {m.role === "bot" && (
                  <button
                    onClick={() => navigator.clipboard.writeText(m.content)}
                    className="absolute top-3 right-4 text-[#00a8ff] text-sm opacity-70 hover:opacity-100 transition cursor-pointer"
                    title="Copy"
                  >
                  <FaCopy className="text-gray-200"/>
                  </button>
              )}
                <ReactMarkdown components={md}>{m.content}</ReactMarkdown>
              </div>
            </motion.div>
          ))}

          {/* Typing Indicator */}
          {typing && (
            <div className="text-[#00a8ff80] text-lg px-3">Saroj GPT is typing…</div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <footer className="px-14 py-6 border-t border-[#0a2e52] bg-[#04182f] sticky bottom-0">
          <div className="flex items-center gap-5 bg-[#052238] px-8 py-5 rounded-2xl border border-[#00a8ff90] shadow-[0_0_18px_#00a8ff70]">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              type="text"
              placeholder="Type a message..."
              className="flex-1 bg-transparent outline-none text-white placeholder:text-[#7092b3] text-lg"
            />
            <svg
              onClick={send}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="#00a8ff"
              strokeWidth="2.5"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              className="cursor-pointer"
            >
              <path d="M22 2L11 13"></path>
              <path d="M22 2L15 22L11 13L2 9L22 2Z"></path>
            </svg>
          </div>
        </footer>
      </main>
    </div>
  );
}
