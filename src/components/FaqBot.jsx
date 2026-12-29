import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FaTimes, FaPaperPlane } from "react-icons/fa";
import { fetchLiveKnowledge, answerQuestion } from "../services/faqBotEngine";

const WAVE_FRAMES = [
  "/brand/person.svg",
  "/brand/person-wave-left.svg",
  "/brand/person.svg",
  "/brand/person-wave-right.svg",
];

const QUICK_PROMPTS = [
  "What is Mind Empowered?",
  "How to turn off music?",
  "Upcoming events",
];

const INITIAL_MESSAGES = [
  {
    id: "welcome",
    sender: "bot",
    text: "Hi! 👋 I'm the Mind Empowered assistant. Ask me about our events, free Saturday webinars, team, newsletters, accessibility options, or how to turn off background music!",
    links: [],
  },
];

const FaqBot = ({ isOpen, onOpen, onClose, language, reducedMotion = false }) => {
  // 'hidden' | 'peek-entering' | 'peek-waving' | 'peek' | 'entering' | 'waving' | 'open' | 'farewell-waving' | 'exiting'
  const [stage, setStage] = useState("hidden");
  const [waveFrameIdx, setWaveFrameIdx] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [liveData, setLiveData] = useState(null);
  const [input, setInput] = useState("");
  const [showQuickPrompts, setShowQuickPrompts] = useState(true);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);

  const containerRef = useRef(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const farewellTimersRef = useRef([]);

  const clearFarewellTimers = () => {
    farewellTimersRef.current.forEach((t) => clearTimeout(t));
    farewellTimersRef.current = [];
  };

  const startFarewellExit = () => {
    if (stage === "farewell-waving" || stage === "exiting" || stage === "hidden") return;
    clearFarewellTimers();
    if (reducedMotion) {
      setStage("hidden");
      onClose?.();
      return;
    }
    setStage("farewell-waving");
    const sinkTimer = setTimeout(() => {
      setStage("exiting");
    }, 2200);
    const hideTimer = setTimeout(() => {
      setStage("hidden");
      onClose?.();
    }, 2750);
    farewellTimersRef.current = [sinkTimer, hideTimer];
  };

  // Preload all 3 mascot SVG frames so arm waving is flicker-free
  useEffect(() => {
    WAVE_FRAMES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Cycle through the 3 SVG frames continuously while peeking, chatting, or waving goodbye
  const isWaving =
    stage === "waving" ||
    stage === "peek-waving" ||
    stage === "peek" ||
    stage === "open" ||
    stage === "farewell-waving";
  useEffect(() => {
    if (!isWaving || reducedMotion) {
      setWaveFrameIdx(0);
      return;
    }
    const interval = setInterval(() => {
      setWaveFrameIdx((prev) => (prev + 1) % WAVE_FRAMES.length);
    }, 360);
    return () => clearInterval(interval);
  }, [isWaving, reducedMotion]);

  // Appear from under the website after 3 seconds of screen idle
  useEffect(() => {
    if (isOpen || hasInteracted) return;

    let idleTimer;
    let waveTimer;
    let settleTimer;

    const triggerPeek = () => {
      fetchLiveKnowledge().then(setLiveData);
      if (reducedMotion) {
        setStage("peek");
      } else {
        setStage("peek-entering");
        waveTimer = setTimeout(() => setStage("peek-waving"), 450);
        settleTimer = setTimeout(() => setStage("peek"), 1500);
      }
    };

    const resetIdleTimer = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(triggerPeek, 3000);
    };

    resetIdleTimer();
    const events = ["mousemove", "mousedown", "keydown", "scroll", "touchstart"];
    events.forEach((ev) => window.addEventListener(ev, resetIdleTimer, { passive: true }));

    return () => {
      clearTimeout(idleTimer);
      clearTimeout(waveTimer);
      clearTimeout(settleTimer);
      events.forEach((ev) => window.removeEventListener(ev, resetIdleTimer));
    };
  }, [isOpen, hasInteracted, reducedMotion]);

  // Trigger entrance -> wave -> open chat box when opened via Navbar FAQ link or clicking mascot
  useEffect(() => {
    if (!isOpen) {
      if (stage === "open" || stage === "entering" || stage === "waving") {
        setStage("hidden");
      }
      return;
    }

    clearFarewellTimers();
    setHasInteracted(true);
    setMessages(INITIAL_MESSAGES);
    setShowQuickPrompts(true);
    setInput("");
    fetchLiveKnowledge().then(setLiveData);

    // If already peeking, just wave briefly then open chat
    if (reducedMotion) {
      setStage("open");
      return;
    }

    const fromPeek = stage.startsWith("peek");
    setStage(fromPeek ? "waving" : "entering");
    const waveTimer = fromPeek ? null : setTimeout(() => setStage("waving"), 450);
    const openTimer = setTimeout(() => setStage("open"), fromPeek ? 1100 : 1900);

    return () => {
      if (waveTimer) clearTimeout(waveTimer);
      clearTimeout(openTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, reducedMotion]);

  // Outside click / touch closes chat box, waves, then slides mascot under website
  useEffect(() => {
    if (stage !== "open") return;

    const handleOutsidePointer = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        startFarewellExit();
      }
    };

    document.addEventListener("mousedown", handleOutsidePointer);
    document.addEventListener("touchstart", handleOutsidePointer, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handleOutsidePointer);
      document.removeEventListener("touchstart", handleOutsidePointer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, reducedMotion]);

  // Escape key closes chat or dismisses peeking mascot
  useEffect(() => {
    if (stage === "hidden") return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (stage === "open") {
          startFarewellExit();
        } else if (isOpen) {
          onClose();
        } else {
          setHasInteracted(true);
          setStage("hidden");
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, isOpen, onClose]);

  useEffect(() => () => clearFarewellTimers(), []);

  useEffect(() => {
    if (stage === "open") {
      messagesEndRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      inputRef.current?.focus();
    }
  }, [messages, stage, reducedMotion]);

  if (stage === "hidden") return null;

  const isPeeking = stage.startsWith("peek");

  const handleMascotClick = () => {
    if (isPeeking) {
      onOpen?.();
    } else if (stage === "open" && !reducedMotion) {
      setStage("waving");
      setTimeout(() => setStage("open"), 950);
    }
  };

  const handleDismissPeek = (e) => {
    e.stopPropagation();
    setHasInteracted(true);
    setStage("hidden");
  };

  const handleSend = (textOverride) => {
    const query = (textOverride ?? input).trim();
    if (!query) return;

    const userMsg = { id: `u_${Date.now()}`, sender: "user", text: query };
    const reply = answerQuestion(query, liveData, language);
    const botMsg = {
      id: `b_${Date.now() + 1}`,
      sender: "bot",
      text: reply.text,
      links: reply.links || [],
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setShowQuickPrompts(false);
    if (textOverride === undefined) setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <style>{`
        @keyframes meBotRise {
          0% { transform: translateY(115%); opacity: 0; }
          100% { transform: translateY(0%); opacity: 1; }
        }
        @keyframes meBotSink {
          0% { transform: translateY(0%); opacity: 1; }
          100% { transform: translateY(115%); opacity: 0; }
        }
        @keyframes meChatPop {
          0% { opacity: 0; transform: translateY(16px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .me-bot-rise {
          animation: meBotRise 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .me-bot-sink {
          animation: meBotSink 0.55s cubic-bezier(0.55, 0, 1, 0.45) forwards;
        }
        .me-chat-pop {
          animation: meChatPop 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .me-no-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .me-no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .me-bot-rise, .me-bot-sink, .me-chat-pop {
            animation: none !important;
          }
        }
      `}</style>

      <div
        ref={containerRef}
        className="fixed bottom-0 right-3 sm:right-6 z-50 flex flex-col items-end pointer-events-none"
        aria-live="polite"
      >
        {/* Chat Box */}
        {stage === "open" && (
          <div
            role="dialog"
            aria-modal="false"
            aria-label="Mind Empowered FAQ Assistant"
            className={`${reducedMotion ? "" : "me-chat-pop"} pointer-events-auto mb-1.5 w-[calc(100vw-24px)] sm:w-[380px] h-[min(430px,calc(100dvh-145px))] sm:h-[min(540px,calc(100dvh-180px))] flex flex-col rounded-2xl bg-[#fdfbf5] border border-[#eadfce] shadow-[0_24px_60px_-14px_rgba(70,23,17,0.35)] overflow-hidden`}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#461711] text-white">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#fdfbf5] flex items-center justify-center overflow-hidden">
                  <img
                    src="/brand/logo.jpeg"
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-sm font-bold leading-tight">ME Assistant</h2>
                  <p className="text-[11px] text-[#ffdb5b]">
                    Ask anything about Mind Empowered
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={startFarewellExit}
                aria-label="Close FAQ Assistant"
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffdb5b]"
              >
                <FaTimes size={15} />
              </button>
            </div>

            {/* Messages */}
            <div
              role="log"
              aria-live="polite"
              aria-label="Chat messages"
              className="me-no-scrollbar flex-1 overflow-y-auto overflow-x-hidden p-3.5 space-y-3 bg-[#fdfbf5]"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] break-words rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                      msg.sender === "user"
                        ? "bg-[#ff7612] text-white rounded-br-sm"
                        : "bg-white text-[#461711] border border-[#eadfce] rounded-bl-sm shadow-sm"
                    }`}
                  >
                    {msg.text}
                    {msg.links && msg.links.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-[#eadfce] flex flex-wrap gap-1.5">
                        {msg.links.map((lnk, i) =>
                          lnk.external ? (
                            <a
                              key={i}
                              href={lnk.href}
                              className="inline-block text-[11px] font-semibold text-[#ff7612] hover:underline bg-[#fff3e8] px-2.5 py-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7612]"
                            >
                              {lnk.label} →
                            </a>
                          ) : (
                            <Link
                              key={i}
                              to={lnk.to}
                              onClick={onClose}
                              className="inline-block text-[11px] font-semibold text-[#ff7612] hover:underline bg-[#fff3e8] px-2.5 py-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7612]"
                            >
                              {lnk.label} →
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick question chips (shown only until user sends a message) */}
            {showQuickPrompts && (
              <div
                className="px-3 py-2 bg-[#f5efe2]/70 border-t border-[#eadfce] flex flex-wrap gap-1.5"
                aria-label="Suggested questions"
              >
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => handleSend(q)}
                    className="shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full bg-white border border-[#eadfce] text-[#461711] hover:border-[#ff7612] hover:text-[#ff7612] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7612]"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input bar */}
            <div className="p-2.5 bg-white border-t border-[#eadfce] flex items-center gap-2">
              <label htmlFor="me-faq-bot-input" className="sr-only">
                Ask a question about Mind Empowered
              </label>
              <input
                id="me-faq-bot-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask a question..."
                className="flex-1 px-3 py-2 text-xs sm:text-sm rounded-xl bg-[#fdfbf5] border border-[#eadfce] text-[#461711] placeholder-[#9c8279] focus:outline-none focus:ring-2 focus:ring-[#ff7612]/45 focus:border-[#ff7612]"
              />
              <button
                type="button"
                onClick={() => handleSend()}
                disabled={!input.trim()}
                aria-label="Send message"
                className="p-2.5 rounded-xl bg-[#ff7612] text-white hover:bg-[#e56508] transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#461711]"
              >
                <FaPaperPlane size={13} />
              </button>
            </div>
          </div>
        )}

        {/* Speech Bubble shown ONLY during idle peek ("Hi there! Click me!"), disappears when chat box opens */}
        {isPeeking && (
          <div className="pointer-events-auto mb-1 mr-2 flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-[#461711] text-[#ffdb5b] text-xs font-bold shadow-lg">
            <button
              type="button"
              onClick={handleMascotClick}
              className="focus-visible:outline-none focus-visible:underline"
            >
              👋 Hi there! Click me
            </button>
            <button
              type="button"
              onClick={handleDismissPeek}
              aria-label="Dismiss assistant"
              className="ml-1 text-white/70 hover:text-white rounded-full p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffdb5b]"
            >
              <FaTimes size={10} />
            </button>
          </div>
        )}

        {/* Mascot rising from / sinking under the website (flush at bottom-0) */}
        <button
          type="button"
          onClick={handleMascotClick}
          aria-label={isPeeking ? "Open Mind Empowered FAQ Assistant" : "Mind Empowered Assistant"}
          aria-expanded={stage === "open"}
          className={`pointer-events-auto block leading-none p-0 m-0 ${
            reducedMotion
              ? ""
              : stage === "exiting"
                ? "me-bot-sink"
                : "me-bot-rise"
          } rounded-t-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7612]`}
        >
          <img
            src={isWaving && !reducedMotion ? WAVE_FRAMES[waveFrameIdx] : "/brand/person.svg"}
            alt="Mind Empowered Mascot"
            className="block w-24 sm:w-36 h-auto drop-shadow-[0_8px_18px_rgba(70,23,17,0.28)] select-none"
            draggable={false}
          />
        </button>
      </div>
    </>
  );
};

export default FaqBot;
