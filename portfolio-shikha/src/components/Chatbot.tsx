import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

import { AnimatePresence, motion } from "framer-motion";

import {
  Bot,
  MessageCircle,
  Send,
  User,
  X,
} from "lucide-react";

type Action = {
  label: string;
  href: string;
  download?: boolean;
};

type Reply = {
  text: string;
  actions?: Action[];
};

type Message = Reply & {
  id: number;
  from: "bot" | "user";
};

const RESUME_URL = `${import.meta.env.BASE_URL}Shikha_Soni_Resume.pdf`;

const WELCOME_MESSAGE: Message = {
  id: 1,
  from: "bot",
  text: "Hey there! 👋\n\nI'm Shikha's portfolio assistant. I can help you explore her technical skills, professional experience, projects and availability.\n\nWhat would you like to know?",
};

const QUICK_REPLIES = [
  {
    icon: "💻",
    label: "Technical Skills",
    question: "What are Shikha's technical skills?",
  },
  {
    icon: "💼",
    label: "Work Experience",
    question: "Tell me about Shikha's work experience.",
  },
  {
    icon: "🚀",
    label: "Explore Projects",
    question: "Tell me about Shikha's projects.",
  },
  {
    icon: "📄",
    label: "Download Resume",
    question: "Can I download Shikha's resume?",
  },
  {
    icon: "✍️",
    label: "Read Blogs",
    question: "Where can I read Shikha's blogs?",
  },
  {
    icon: "🤝",
    label: "Hire Shikha",
    question: "How can I hire Shikha?",
  },
];

function getBotReply(input: string): Reply {
  const question = input.toLowerCase().trim();

  // Resume

  if (/\b(resume|cv|download)\b/.test(question)) {
    return {
      text: "You can download Shikha's latest resume to explore her professional experience, education, technical skills and projects.",
      actions: [
        {
          label: "Download Resume",
          href: RESUME_URL,
          download: true,
        },
      ],
    };
  }

  // Blogs

  if (/\b(blog|blogs|medium|article|articles|writing)\b/.test(question)) {
    return {
      text: "Shikha shares technical articles and learning experiences on Medium. Explore her profile to read her published content.",
      actions: [
        {
          label: "Visit Medium ↗",
          href: "https://medium.com/@shikhasonikhw",
        },
        {
          label: "Explore Blogs",
          href: "#blogs",
        },
      ],
    };
  }

  // GitHub

  if (/\b(github|repository|repositories|source code)\b/.test(question)) {
    return {
      text: "Explore Shikha's GitHub profile to discover her public repositories, projects and development work.",
      actions: [
        {
          label: "Visit GitHub ↗",
          href: "https://github.com/shikha2209",
        },
      ],
    };
  }

  // LinkedIn

  if (/\b(linkedin)\b/.test(question)) {
    return {
      text: "Connect with Shikha on LinkedIn to explore her professional background and discuss career opportunities.",
      actions: [
        {
          label: "Connect on LinkedIn ↗",
          href: "https://www.linkedin.com/in/shikha-soni-2209/",
        },
      ],
    };
  }

  // Contact and hiring

  if (
    /\b(contact|email|phone|hire|hiring|connect|recruiter|reach|interview|freelance)\b/.test(
      question
    )
  ) {
    return {
      text: "Shikha is open to Frontend Developer, React.js, Next.js and Full Stack Developer opportunities.\n\n📧 Email: shikhasoni2209@gmail.com\n\n📞 Phone: +91 6264968375\n\n📍 Khandwa, Madhya Pradesh\n\nOpen to remote work and relocation.",
      actions: [
        {
          label: "Send Email",
          href: "mailto:shikhasoni2209@gmail.com",
        },
        {
          label: "Contact Shikha",
          href: "#contact",
        },
        {
          label: "LinkedIn ↗",
          href: "https://www.linkedin.com/in/shikha-soni-2209/",
        },
      ],
    };
  }

  // Availability

  if (
    /\b(available|availability|opportunity|opportunities|relocation|remote|onsite|hybrid)\b/.test(
      question
    )
  ) {
    return {
      text: "Shikha is currently open to full-time software development opportunities, particularly Frontend and Full Stack Developer roles. She is open to remote work and relocation across India.",
      actions: [
        {
          label: "Discuss an Opportunity",
          href: "#contact",
        },
      ],
    };
  }

  // Travel CRM

  if (/\b(crm|travel|rbac|jwt)\b/.test(question)) {
    return {
      text: "Shikha is currently contributing to a Travel CRM platform.\n\nTechnology stack:\n• Next.js and React\n• TypeScript\n• Node.js and Express.js\n• MongoDB\n\nHer contributions include responsive UI development, REST API integration, JWT authentication, role-based access control, pull request reviews and team coordination.",
      actions: [
        {
          label: "Explore Projects",
          href: "#projects",
        },
      ],
    };
  }

  // Skills

  if (
    /\b(skill|skills|technology|technologies|tech|stack|language|languages|react|next|typescript|javascript|backend|frontend|mongodb|node)\b/.test(
      question
    )
  ) {
    return {
      text: "Shikha works with a modern full-stack technology stack:\n\n💻 Frontend\nReact.js, Next.js, TypeScript, JavaScript, HTML5 and CSS3.\n\n⚙️ Backend\nNode.js, Express.js, REST APIs, JWT and RBAC.\n\n🗄️ Database\nMongoDB, Mongoose and MongoDB Atlas.\n\n🎨 UI & Styling\nTailwind CSS, Material UI, Bootstrap and Framer Motion.\n\n🛠️ Development\nGit, GitHub, Vite, debugging, API integration and responsive design.",
      actions: [
        {
          label: "View Technical Skills",
          href: "#skills",
        },
      ],
    };
  }

  // Experience

  if (
    /\b(work|experience|career|job|company|coditude|indux|sevenmentor|chegg|employment)\b/.test(
      question
    )
  ) {
    return {
      text: "Here's an overview of Shikha's professional journey:\n\n💼 Indux Technology\nFull Stack Developer Intern\nNov 2026 – Present\nWorking on a Travel CRM platform.\n\n📚 SevenMentor, Pune\nFull Stack Development Training\nSep 2026 – Nov 2026\n\n💻 Coditude Ltd, Pune\nSoftware Trainee Engineer\nOct 2023 – Jan 2025\nReact development, REST API integration and responsive interfaces.\n\n🎓 Chegg\nComputer Science Subject Matter Specialist\nSep 2021 – Sep 2022.",
      actions: [
        {
          label: "Explore Career Journey",
          href: "#journey",
        },
        {
          label: "Download Resume",
          href: RESUME_URL,
          download: true,
        },
      ],
    };
  }

  // Projects

  if (
    /\b(project|projects|portfolio|build|built|ecommerce|giftos|weather|game)\b/.test(
      question
    )
  ) {
    return {
      text: "Shikha has worked on several web development projects:\n\n🚀 Travel CRM Platform\nFull-stack application using Next.js, Node.js and MongoDB.\n\n🌐 Personal Portfolio\nReact, TypeScript, Tailwind CSS and Framer Motion.\n\n🛒 Ecommerce Giftos\nShopping interface with dynamic cart functionality.\n\n🌦️ Weather Application\nWeather information using API integration.\n\n🎮 Tic-Tac-Toe\nInteractive React-based game.",
      actions: [
        {
          label: "Explore Projects",
          href: "#projects",
        },
        {
          label: "Visit GitHub ↗",
          href: "https://github.com/shikha2209",
        },
      ],
    };
  }

  // Education

  if (
    /\b(education|degree|college|university|study|mba|qualification|cgpa)\b/.test(
      question
    )
  ) {
    return {
      text: "Shikha has a background in technology and business management.\n\n🎓 MBA – Information Technology\nIPS Academy, DAVV University, Indore\n2018 – 2020\n\n🎓 B.E. – Computer Science Engineering\nSri Parshuram Institute of Technology & Research, Khandwa\n2014 – 2018\nCGPA: 7.59\n\nShe also completed Full Stack Development Training at SevenMentor, Pune.",
      actions: [
        {
          label: "View Education & Journey",
          href: "#journey",
        },
      ],
    };
  }

  // Location

  if (/\b(location|based|city|place|where)\b/.test(question)) {
    return {
      text: "Shikha is based in Khandwa, Madhya Pradesh, India. She is open to remote opportunities and relocation for suitable roles.",
    };
  }

  // Introduction

  if (
    /\b(who|about|yourself|introduce|introduction)\b/.test(question)
  ) {
    return {
      text: "Shikha Soni is a Frontend and Full Stack Developer passionate about building responsive, scalable and user-centric web applications.\n\nShe has professional experience with React development and is currently contributing to a Travel CRM platform at Indux Technology.\n\nHer focus is on clean code, intuitive interfaces and solving real-world problems.",
      actions: [
        {
          label: "More About Shikha",
          href: "#about",
        },
      ],
    };
  }

  // Greetings

  if (
    /^(hello|hi|hey|good morning|good afternoon|good evening)[!.\s]*$/.test(
      question
    )
  ) {
    return {
      text: "Hey there! 👋\n\nWelcome to Shikha's portfolio. Feel free to ask me about her skills, experience, projects, education or career opportunities.",
    };
  }

  // Thanks

  if (/\b(thank|thanks|thankyou)\b/.test(question)) {
    return {
      text: "You're welcome! 😊\n\nFeel free to explore more of Shikha's portfolio or ask me another question.",
    };
  }

  // Fallback

  return {
    text: "I'm Shikha's portfolio assistant, and I can help with information about:\n\n• Technical skills\n• Professional experience\n• Projects\n• Education\n• Resume\n• Blogs and social profiles\n• Hiring and contact details\n\nTry asking me about any of these topics!",
  };
}

export function Chatbot() {
  const [open, setOpen] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    WELCOME_MESSAGE,
  ]);

  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const messageId = useRef(2);

  const messageContainerRef = useRef<HTMLDivElement>(null);

  const timeoutRef = useRef<number | null>(null);

  const pendingRef = useRef(false);

  // Scroll only inside chatbot

  useEffect(() => {
    const container = messageContainerRef.current;

    if (container && open) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, typing, open]);

  // Clear pending response when unmounted

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Close chatbot with Escape key

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  // Send message

  const sendMessage = (text: string) => {
    const trimmedText = text.trim();

    if (!trimmedText || pendingRef.current) return;

    pendingRef.current = true;

    const userMessage: Message = {
      id: messageId.current++,
      from: "user",
      text: trimmedText,
    };

    setMessages((current) => [...current, userMessage]);

    setInput("");
    setTyping(true);

    timeoutRef.current = window.setTimeout(() => {
      const reply = getBotReply(trimmedText);

      const botMessage: Message = {
        id: messageId.current++,
        from: "bot",
        ...reply,
      };

      setMessages((current) => [...current, botMessage]);

      setTyping(false);

      pendingRef.current = false;
      timeoutRef.current = null;
    }, 750);
  };

  // Form submit

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    sendMessage(input);
  };

  // Reset conversation

  const resetChat = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    pendingRef.current = false;

    setMessages([WELCOME_MESSAGE]);
    setInput("");
    setTyping(false);

    messageId.current = 2;
  };

  return (
    <>
      {/* Floating Chat Button */}

      <motion.button
        type="button"
        aria-label={
          open
            ? "Close portfolio assistant"
            : "Open portfolio assistant"
        }
        aria-expanded={open}
        aria-controls="portfolio-chatbot"
        onClick={() => setOpen((current) => !current)}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[100] flex h-14 w-14 sm:h-15 sm:w-15 items-center justify-center rounded-full bg-linear-to-br from-primary to-secondary text-white shadow-[0_8px_35px_rgba(37,99,235,0.45)] border border-white/15 cursor-pointer"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="w-6 h-6" />
            </motion.span>
          ) : (
            <motion.span
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageCircle className="w-6 h-6" />
            </motion.span>
          )}
        </AnimatePresence>

        {!open && (
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#10182c]" />
        )}
      </motion.button>

      {/* Chat Window */}

      <AnimatePresence>
        {open && (
          <motion.div
            id="portfolio-chatbot"
            role="dialog"
            aria-label="Shikha's portfolio assistant"
            initial={{
              opacity: 0,
              y: 25,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 25,
              scale: 0.96,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 28,
            }}
            className="portfolio-chatbot fixed bottom-24 right-3 sm:right-6 z-[100] flex w-[calc(100%-1.5rem)] max-w-[390px] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#10182c]/95 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.5)]"
            style={{
              height: "min(570px, calc(100dvh - 115px))",
            }}
          >
            {/* Header */}

            <div className="relative shrink-0 overflow-hidden bg-linear-to-r from-primary to-secondary px-4 py-4">

              <div className="absolute -top-12 -right-10 w-36 h-36 rounded-full bg-white/10 blur-2xl pointer-events-none" />

              <div className="relative flex items-center gap-3">

                {/* Assistant Avatar */}

                <div className="w-11 h-11 shrink-0 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>

                {/* Header Content */}

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white">
                    Shikha's Assistant
                  </p>

                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />

                    <span className="text-[11px] text-white/80">
                      Interactive Portfolio Guide
                    </span>
                  </div>
                </div>

                {/* Reset Button */}

                <button
                  type="button"
                  onClick={resetChat}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                    aria-hidden="true"
                  >
                    <path d="M3 12a9 9 0 1 1 3 6.7" />
                    <path d="M3 4v8h8" />
                  </svg>
                </button>

                {/* Close Button */}

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chatbot"
                  className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

              </div>
            </div>

            {/* Messages Container */}

            <div
              ref={messageContainerRef}
              role="log"
              aria-live="polite"
              className="chat-messages min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-4 py-5 space-y-4"
            >
              <p className="text-center text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-5">
                Portfolio Conversation
              </p>

              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`flex items-end gap-2 ${
                    message.from === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  {/* Bot Avatar */}

                  {message.from === "bot" && (
                    <div className="w-7 h-7 shrink-0 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-blue-400" />
                    </div>
                  )}

                  {/* Message Bubble */}

                  <div
                    className={`min-w-0 max-w-[85%] rounded-2xl px-3.5 py-3 text-[13px] leading-relaxed ${
                      message.from === "user"
                        ? "rounded-br-sm bg-linear-to-br from-primary to-secondary text-white"
                        : "rounded-bl-sm bg-white/6 border border-white/10 text-white/85"
                    }`}
                  >
                    <p className="whitespace-pre-line wrap-break-word">
                      {message.text}
                    </p>

                    {/* Action Links */}

                    {message.actions &&
                      message.actions.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-4">

                          {message.actions.map((action) => (
                            <a
                              key={action.label}
                              href={action.href}
                              download={
                                action.download
                                  ? "Shikha_Soni_Resume.pdf"
                                  : undefined
                              }
                              target={
                                action.href.startsWith("https://")
                                  ? "_blank"
                                  : undefined
                              }
                              rel={
                                action.href.startsWith("https://")
                                  ? "noopener noreferrer"
                                  : undefined
                              }
                              onClick={() => {
                                if (
                                  action.href.startsWith("#")
                                ) {
                                  setOpen(false);
                                }
                              }}
                              className="inline-flex items-center justify-center rounded-lg border border-primary/25 bg-primary/10 px-3 py-2 text-[11px] font-medium text-blue-300 hover:bg-primary/20 hover:border-primary/50 transition-colors"
                            >
                              {action.label}
                            </a>
                          ))}

                        </div>
                      )}
                  </div>

                  {/* User Avatar */}

                  {message.from === "user" && (
                    <div className="w-7 h-7 shrink-0 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center">
                      <User className="w-4 h-4 text-white/80" />
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Typing Animation */}

              {typing && (
                <div className="flex items-end gap-2">

                  <div className="w-7 h-7 shrink-0 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-blue-400" />
                  </div>

                  <div className="flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-bl-sm border border-white/10 bg-white/5">

                    {[0, 1, 2].map((item) => (
                      <motion.span
                        key={item}
                        animate={{
                          y: [0, -4, 0],
                          opacity: [0.5, 1, 0.5],
                        }}
                        transition={{
                          duration: 0.7,
                          repeat: Infinity,
                          delay: item * 0.15,
                        }}
                        className="w-1.5 h-1.5 rounded-full bg-blue-400"
                      />
                    ))}

                  </div>
                </div>
              )}

              {/* Quick Question Cards */}

              {messages.length === 1 && !typing && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="pt-2"
                >
                  <p className="text-xs font-medium text-muted-foreground mb-3">
                    Explore quick questions
                  </p>

                  <div className="grid grid-cols-2 gap-2">

                    {QUICK_REPLIES.map((reply) => (
                      <button
                        key={reply.label}
                        type="button"
                        onClick={() =>
                          sendMessage(reply.question)
                        }
                        disabled={typing}
                        className="group min-w-0 flex items-center gap-2 rounded-xl border border-white/10 bg-white/4 px-3 py-3 text-left hover:border-primary/40 hover:bg-primary/10 transition-all duration-300 cursor-pointer disabled:opacity-50"
                      >
                        <span
                          aria-hidden="true"
                          className="text-sm shrink-0"
                        >
                          {reply.icon}
                        </span>

                        <span className="text-[11px] font-medium text-white/75 group-hover:text-white leading-snug">
                          {reply.label}
                        </span>
                      </button>
                    ))}

                  </div>
                </motion.div>
              )}

            </div>

            {/* Input Section */}

            <div className="shrink-0 border-t border-white/10 bg-[#10182c]/80 px-3 pt-3 pb-2">

              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2"
              >
                <input
                  value={input}
                  onChange={(event) =>
                    setInput(event.target.value)
                  }
                  placeholder="Ask about Shikha..."
                  aria-label="Message for portfolio assistant"
                  maxLength={500}
                  autoComplete="off"
                  className="min-w-0 flex-1 h-11 rounded-xl border border-white/10 bg-white/5 px-3 text-base sm:text-sm text-white outline-none placeholder:text-white/35 focus:border-primary/60 focus:bg-white/8 transition-all duration-300"
                />

                <motion.button
                  type="submit"
                  aria-label="Send message"
                  disabled={!input.trim() || typing}
                  whileTap={{ scale: 0.92 }}
                  className="w-11 h-11 shrink-0 rounded-xl bg-linear-to-br from-primary to-secondary text-white flex items-center justify-center shadow-lg hover:shadow-primary/25 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </form>

              {/* Bottom Credit */}

              <p className="text-center text-[10px] text-muted-foreground py-2">
                Shikha Soni · Personal Portfolio Assistant
              </p>

            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}