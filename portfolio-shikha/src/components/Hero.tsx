import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Link,
  BookOpen,
  Mail,
  ArrowDown,
  Code2,
  Sparkles,
} from "lucide-react";

const TECH_STACK = [
  "React.js",
  "Next.js",
  "Express.js",
  "TypeScript",
  "Node.js",
  "MongoDB",
];

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    icon: Code2,
    url: "https://github.com/shikha2209",
    color: "hover:text-white",
  },
  {
    name: "LinkedIn",
    icon: Link,
    url: "https://www.linkedin.com/in/shikha-soni-2209/",
    color: "hover:text-blue-400",
  },
  {
    name: "Medium",
    icon: BookOpen,
    url: "https://medium.com/@shikhasonikhw",
    color: "hover:text-green-400",
  },
  {
    name: "Email",
    icon: Mail,
    url: "mailto:shikhasoni2209@gmail.com",
    color: "hover:text-purple-400",
  },
];

const FLOATING_TECH = [
  {
    name: "React.js",
    position: "top-[22%] left-[5%]",
    duration: 5,
    delay: 0,
  },
  {
    name: "TypeScript",
    position: "top-[58%] left-[4%]",
    duration: 7,
    delay: 1,
  },
  {
    name: "Next.js",
    position: "top-[25%] right-[5%]",
    duration: 6,
    delay: 2,
  },
  {
    name: "Node.js",
    position: "top-[58%] right-[4%]",
    duration: 8,
    delay: 0.5,
  },
  {
    name: "MongoDB",
    position: "top-[38%] right-[9%]",
    duration: 9,
    delay: 1.5,
  },
   {
    name: "Express.Js",
    position: "top-[39%] right-[79%]",
    duration: 9,
    delay: 1.5,
  },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
        delayChildren: reduceMotion ? 0 : 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-svh flex flex-col items-center justify-center pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-24 overflow-hidden"
    >
      {/* Background Glow */}

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] rounded-full bg-blue-500/5 blur-[100px]" />

        <div className="absolute bottom-[10%] right-[10%] w-[300px] h-[300px] rounded-full bg-purple-500/5 blur-[100px]" />
      </div>

      {/* Main Hero Content */}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center max-w-5xl px-5 sm:px-8 w-full"
      >
        {/* Availability Badge */}

        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2.5 mb-7"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />

            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>

          <span className="text-[11px] sm:text-sm font-medium text-emerald-400">
            Available for full-time opportunities
          </span>
        </motion.div>

        {/* Introduction */}

        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-2 mb-4"
        >
          <Code2 className="w-4 h-4 text-primary" />

          <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Hello World, I'm
          </span>
        </motion.div>

        {/* Name */}

        <motion.h1
          variants={itemVariants}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[1.1] mb-5"
        >
          <span className="text-gradient">
            Shikha Soni
          </span>

          <span className="text-primary">.</span>
        </motion.h1>

        {/* Professional Headline */}

        <motion.h2
          variants={itemVariants}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight mb-5"
        >
          I turn ideas into{" "}

          <span className="text-gradient">
            digital experiences.
          </span>
        </motion.h2>

        {/* Description */}

        <motion.p
          variants={itemVariants}
          className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-7"
        >
          Frontend & Full Stack Developer passionate
          about building responsive, scalable and
          user-centric web applications using modern
          technologies, clean code and thoughtful design.
        </motion.p>

        {/* Developer Roles */}

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-7"
        >
          <span className="glass-panel rounded-full px-4 py-2 text-xs sm:text-sm font-medium">
            Frontend Developer
          </span>

          <span className="glass-panel rounded-full px-4 py-2 text-xs sm:text-sm font-medium">
            Full Stack Developer
          </span>

          <span className="glass-panel rounded-full px-4 py-2 text-xs sm:text-sm font-medium text-accent inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            React & Next.js
          </span>
        </motion.div>

        {/* Technology Stack */}

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-9"
        >
          {TECH_STACK.map((tech) => (
            <span
              key={tech}
              className="px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs sm:text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors duration-300"
            >
              {tech}
            </span>
          ))}
        </motion.div>

        {/* CTA Buttons */}

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 max-w-sm sm:max-w-none mx-auto"
        >
          <a
            href="#projects"
            className="group inline-flex items-center justify-center gap-3 w-full sm:w-auto min-h-12 px-8 py-3 rounded-full bg-white text-black text-sm sm:text-base font-semibold shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:bg-white/90 transition-all duration-300"
          >
            Explore My Work

            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </a>

          <a
            href={`${import.meta.env.BASE_URL}Shikha_Soni_Resume.pdf`}
            download="Shikha_Soni_Resume.pdf"
            className="group inline-flex items-center justify-center gap-3 w-full sm:w-auto min-h-12 px-8 py-3 rounded-full border border-white/20 bg-white/5 text-sm sm:text-base font-medium hover:border-primary hover:bg-primary/10 hover:text-primary transition-all duration-300"
          >
            <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform duration-300" />

            Download Resume
          </a>
        </motion.div>

        {/* Social Media Links */}

        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center mt-9"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-white/15" />

            <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Connect with me
            </span>

            <span className="w-8 h-px bg-white/15" />
          </div>

          <div className="flex items-center justify-center gap-4 sm:gap-6">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              const isEmail = social.name === "Email";

              return (
                <a
                  key={social.name}
                  href={social.url}
                  target={isEmail ? undefined : "_blank"}
                  rel={
                    isEmail
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={social.name}
                  className={`group flex flex-col items-center gap-2 text-muted-foreground ${social.color} transition-colors duration-300`}
                >
                  <motion.div
                    whileHover={
                      reduceMotion ? undefined : { y: -5 }
                    }
                    whileTap={
                      reduceMotion
                        ? undefined
                        : { scale: 0.95 }
                    }
                    className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border border-white/10 bg-white/5 group-hover:border-current group-hover:bg-white/10 transition-colors duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.div>

                  <span className="text-[10px] sm:text-xs">
                    {social.name}
                  </span>
                </a>
              );
            })}
          </div>
        </motion.div>
      </motion.div>

      {/* Floating Technology Badges */}

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden hidden xl:block z-0"
      >
        {FLOATING_TECH.map((tech) => (
          <motion.div
            key={tech.name}
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [0, -18, 0],
                    rotate: [0, 4, 0],
                  }
            }
            transition={{
              duration: tech.duration,
              delay: tech.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`absolute ${tech.position} glass-panel px-4 py-2.5 rounded-2xl text-sm font-medium opacity-40`}
          >
            {tech.name}
          </motion.div>
        ))}
      </div>

      {/* Scroll Indicator */}

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: reduceMotion ? 0 : 1.2,
          duration: reduceMotion ? 0 : 0.8,
        }}
        className="relative z-10 mt-10 sm:mt-12 md:mt-16 flex flex-col items-center gap-3 shrink-0 group"
      >
        <span className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-[0.3em] group-hover:text-primary transition-colors">
          Scroll to Explore
        </span>

        <div className="w-5 h-8 sm:w-6 sm:h-10 rounded-full border border-white/30 flex justify-center pt-2 group-hover:border-primary transition-colors">
          <motion.div
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [0, 10, 0],
                    opacity: [1, 0.4, 1],
                  }
            }
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1.5 h-1.5 rounded-full bg-primary"
          />
        </div>

        <ArrowDown className="w-3.5 h-3.5 text-muted-foreground motion-safe:animate-bounce" />
      </motion.a>
    </section>
  );
}