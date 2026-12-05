"use client";
/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useRef, useEffect } from "react";
import type { MessageType } from "@/hooks/useLocalStorage";
import useLocalStorage from "@/hooks/useLocalStorage";
import { renderMarkdownToHtml } from "@/utils/markdownToHtml";
import { FaUser, FaPaperPlane } from "react-icons/fa";
import { MdOutlineOpenInNew } from "react-icons/md";
import { HiX, HiTrash } from "react-icons/hi";
import { LuBot } from "react-icons/lu";
import { FaRegMessage } from "react-icons/fa6";

const INITIAL_BOT_MESSAGE: MessageType = {
  role: "bot",
  message:
    "Hey there! 👋 I'm **ParasBot** — Paras's AI assistant. Ask me anything about his technical skills, projects, work experience, or background!",
};

const SUGGESTED_QUESTIONS = [
  "💼 Tell me about Paras's experience",
  "🛠️ What is Paras's tech stack?",
  "🚀 What projects has Paras built?",
  "🎓 Tell me about Paras's education",
];

export default function Chatbot({ minimize = true }: { minimize: boolean }) {
  const localStorageKey = "chats";
  const recentChatsCount = 6;
  const [isOpen, setIsOpen] = useState<boolean>(!minimize);
  const [isLocalPending, setIsLocalPending] = useState<boolean>(false);
  const chatWindow = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const {
    data: messages,
    isPending: isRemotePending,
    setDataInLS: setMessages,
    appendMessageInLS: appendMessage,
    setPendingInLS,
  } = useLocalStorage(localStorageKey, [INITIAL_BOT_MESSAGE]);
  const [messageInput, setMessageInput] = useState("");
  const isDisabled = isLocalPending || isRemotePending;

  const getBotReply = async (messagesArray: MessageType[]): Promise<string> => {
    try {
      const resp = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(messagesArray),
      });
      const data = await resp.json();
      return (
        (typeof data?.data === "string" && data.data.trim()) ||
        "Sorry, I couldn't process that response."
      );
    } catch {
      return "An error occurred while fetching the response. Please try again.";
    }
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isDisabled) return;

    setIsLocalPending(true);
    setPendingInLS(true);
    const cleanHistory = messages.filter((msg) => msg.message !== "LOADING");
    const messagesArray: MessageType[] = [
      ...cleanHistory,
      { role: "user", message: trimmed },
    ];

    setMessages(messagesArray);
    setMessageInput("");

    const contextSlice =
      messagesArray.length <= recentChatsCount + 1
        ? messagesArray
        : messagesArray.slice(messagesArray.length - (recentChatsCount + 1));

    try {
      const replyMarkdown = await getBotReply(contextSlice);
      appendMessage({ role: "bot", message: replyMarkdown });
    } finally {
      setPendingInLS(false);
      setIsLocalPending(false);
    }
  };

  const handleSend = () => {
    sendMessage(messageInput);
  };

  const handleClearChat = () => {
    setPendingInLS(false);
    setIsLocalPending(false);
    setMessages([INITIAL_BOT_MESSAGE]);
  };

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;
    requestAnimationFrame(() => {
      container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
    });
  }, [messages, isOpen, isDisabled]);

  const showInlineSuggestions = messages.length <= 2;

  const renderSuggestionButtons = (horizontal: boolean) => (
    <div
      className={
        horizontal
          ? "flex items-center gap-2 overflow-x-auto flex-nowrap chat-scroll pb-1.5"
          : "flex flex-wrap gap-1.5 sm:gap-2"
      }
    >
      {SUGGESTED_QUESTIONS.map((question, qIdx) => (
        <button
          key={qIdx}
          type="button"
          disabled={isDisabled}
          onClick={() => sendMessage(question)}
          className={`${
            horizontal ? "flex-shrink-0 whitespace-nowrap" : "text-left"
          } text-xs bg-gray-800/80 hover:bg-cyan-950/60 text-gray-300 hover:text-cyan-300 border border-gray-700/80 hover:border-cyan-500/40 rounded-full px-3 py-1.5 transition-all shadow-sm disabled:opacity-50`}
        >
          {question}
        </button>
      ))}
    </div>
  );

  const renderMessages = () => {
    const displayMessages = isDisabled
      ? [...messages, { role: "bot", message: "LOADING" }]
      : messages;

    return (
      <>
        {displayMessages.map((msg, idx) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={idx}
              className={`flex items-start gap-2.5 sm:gap-3 ${
                isUser ? "flex-row-reverse" : "flex-row"
              }`}
            >
              {/* Avatar */}
              <div className="flex-shrink-0 mt-0.5">
                <div
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-white shadow-md ${
                    isUser
                      ? "bg-gradient-to-br from-cyan-600 to-blue-600 ring-2 ring-cyan-500/30"
                      : "bg-gradient-to-br from-indigo-500 to-cyan-500 ring-2 ring-indigo-500/30"
                  }`}
                >
                  {isUser ? (
                    <FaUser className="text-[10px] sm:text-xs" />
                  ) : (
                    <LuBot className="text-xs sm:text-sm" />
                  )}
                </div>
              </div>

              {/* Message Bubble */}
              <div
                className={`max-w-[85%] sm:max-w-[80%] px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-md ${
                  isUser
                    ? "user-bubble rounded-tr-xs"
                    : "bot-bubble chat-markdown rounded-tl-xs"
                }`}
              >
                {msg.message === "LOADING" ? (
                  <div className="flex items-center gap-1.5 py-1 px-1">
                    <span
                      className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                ) : isUser ? (
                  <div className="whitespace-pre-wrap break-words">
                    {msg.message}
                  </div>
                ) : (
                  <div
                    className="break-words"
                    dangerouslySetInnerHTML={{
                      __html: renderMarkdownToHtml(msg.message),
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </>
    );
  };

  return (
    <div
      className={
        minimize
          ? "fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50"
          : "w-full flex flex-col items-center justify-center"
      }
    >
      {/* Floating trigger button when closed */}
      {!isOpen && minimize && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open ParasBot Chat"
          className="relative group bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white p-4 rounded-full shadow-2xl shadow-cyan-500/30 hover:scale-110 active:scale-95 transition-all ring-4 ring-cyan-500/20 flex items-center justify-center"
        >
          <FaRegMessage className="text-xl sm:text-2xl" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full ring-2 ring-gray-900 animate-pulse" />
          <span className="absolute right-full mr-3 px-3 py-1.5 bg-gray-900/95 border border-gray-700 text-xs text-white rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
            Chat with ParasBot AI ✨
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          ref={chatWindow}
          className={`${
            minimize
              ? "fixed inset-x-3 bottom-3 sm:inset-auto sm:right-6 sm:bottom-6 w-auto sm:w-[400px] md:w-[440px] h-[75vh] sm:h-[580px] max-h-[85vh] z-50"
              : "w-full max-w-5xl lg:max-w-6xl xl:max-w-7xl h-[84vh] md:h-[86vh]"
          } bg-gray-900/95 backdrop-blur-xl border border-gray-800 shadow-2xl shadow-cyan-950/50 rounded-2xl sm:rounded-3xl flex flex-col overflow-hidden min-h-0`}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-900 via-gray-900 to-gray-950 border-b border-gray-800/90 px-4 py-3 sm:py-3.5 flex justify-between items-center flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25 ring-2 ring-cyan-500/30">
                  <LuBot className="text-lg sm:text-xl" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full ring-2 ring-gray-900" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-sm sm:text-base tracking-wide">
                    ParasBot
                  </span>
                  <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-[10px] px-1.5 py-0.5 rounded-full font-medium">
                    AI
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Online
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 sm:gap-2">
              {/* Clear chat button */}
              <button
                type="button"
                onClick={handleClearChat}
                title="Clear chat history"
                aria-label="Clear chat"
                className="text-gray-400 hover:text-red-400 p-2 rounded-lg hover:bg-gray-800/80 transition-colors"
              >
                <HiTrash className="text-lg sm:text-xl" />
              </button>

              {/* Minimized specific controls */}
              {minimize && (
                <>
                  <button
                    type="button"
                    title="Open in full page"
                    aria-label="Open full page"
                    onClick={() => {
                      window.open("/chatbot");
                    }}
                    className="text-gray-400 hover:text-cyan-400 p-2 rounded-lg hover:bg-gray-800/80 transition-colors"
                  >
                    <MdOutlineOpenInNew className="text-lg sm:text-xl" />
                  </button>
                  <button
                    type="button"
                    title="Close"
                    aria-label="Close chatbot"
                    onClick={() => setIsOpen(false)}
                    className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-gray-800/80 transition-colors"
                  >
                    <HiX className="text-lg sm:text-xl" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Messages Container */}
          <div
            ref={messagesContainerRef}
            className="flex-1 chat-scroll overflow-y-auto p-4 space-y-3.5 bg-gray-950/70"
          >
            {renderMessages()}

            {/* Suggested prompts inside message area at start */}
            {showInlineSuggestions && (
              <div className="pt-2">
                <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wider mb-2">
                  Suggested Questions
                </p>
                {renderSuggestionButtons(false)}
              </div>
            )}
          </div>

          {/* Input Footer + Horizontal Suggestions after chat starts */}
          <div className="border-t border-gray-800/80 bg-gray-900/90 backdrop-blur-md flex-shrink-0">
            {!showInlineSuggestions && (
              <div className="px-3 sm:px-4 pt-2.5 pb-1">
                {renderSuggestionButtons(true)}
              </div>
            )}

            <div
              className={`px-3 pb-3 sm:px-4 sm:pb-4 flex items-center gap-2 ${
                showInlineSuggestions ? "pt-3 sm:pt-4" : "pt-1"
              }`}
            >
              <input
                type="text"
                disabled={isDisabled}
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Ask ParasBot anything..."
                className="flex-1 bg-gray-800/80 border border-gray-700/80 focus:border-cyan-400 focus:bg-gray-800 focus:ring-2 focus:ring-cyan-500/20 rounded-full px-4 py-2.5 text-xs sm:text-sm text-gray-100 placeholder:text-gray-400 outline-none transition-all disabled:opacity-50"
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
              <button
                onClick={handleSend}
                disabled={isDisabled || !messageInput.trim()}
                aria-label="Send Message"
                className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white flex items-center justify-center shadow-lg shadow-cyan-500/25 transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 active:scale-95 flex-shrink-0"
              >
                <FaPaperPlane className="text-xs sm:text-sm" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
