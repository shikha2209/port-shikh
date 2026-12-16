import { motion } from "framer-motion";
import {
 
  BookOpen,
  Mail,
  ArrowUp,
  Heart,
} from "lucide-react";
function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.81 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.76.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.82 1.1.82 2.22v3.31c0 .32.22.69.83.57C20.56 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2zM8 19H5V9h3v10zM6.5 7.5a1.75 1.75 0 110-3.5 1.75 1.75 0 010 3.5zM19 19h-3v-5.5c0-1.3-.03-2.97-1.81-2.97-1.81 0-2.09 1.41-2.09 2.88V19h-3V9h2.88v1.37h.04c.4-.76 1.38-1.56 2.84-1.56C17.9 8.81 19 10.81 19 13.41V19z" />
    </svg>
  );
}
const FOOTER_LINKS = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Journey", href: "#journey" },
  { name: "Blogs", href: "#blogs" },
  { name: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    icon: GithubIcon,
    href: "https://github.com/shikha2209",
  },
  {
    name: "LinkedIn",
    icon: LinkedinIcon,
    href: "https://www.linkedin.com/in/shikha-soni-2209/",
  },
  {
    name: "Medium",
    icon: BookOpen,
    href: "https://medium.com/@shikhasonikhw",
  },
  {
    name: "Email",
    icon: Mail,
    href: "mailto:shikhasoni2209@gmail.com",
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    window.history.replaceState(null, "", "#hero");
  };

  return (
    <footer className="relative z-10 mt-8 border-t border-white/10 bg-[#0b1020]/40 backdrop-blur-xl">

      {/* Top Gradient Line */}

      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent"
      />

      <div className="w-full max-w-5xl mx-auto px-5 sm:px-6 pt-10 md:pt-12 pb-6">

        {/* Main Footer Grid */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 items-start">

          {/* Brand Section */}

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center md:items-start text-center md:text-left"
          >
            <a
              href="#hero"
              className="text-3xl font-display font-bold tracking-tighter mb-3 hover:opacity-80 transition-opacity"
            >
              SS<span className="text-primary">.</span>
            </a>

            <h3 className="text-xl font-display font-bold text-white mb-2">
              Shikha Soni
            </h3>

            <p className="text-sm text-primary font-medium mb-3">
              Frontend & Full Stack Developer
            </p>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Building meaningful digital experiences
              through clean code, modern technologies
              and thoughtful design.
            </p>
          </motion.div>

          {/* Center - Quick Navigation */}

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col items-center text-center"
          >
            <h3 className="text-base font-sans font-semibold text-white mb-5">
              Quick Links
            </h3>

            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-x-8 gap-y-4"
            >
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </motion.div>

          {/* Right Side - Social Links */}

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center md:items-end text-center md:text-right"
          >
            <h3 className="text-base font-sans font-semibold text-white mb-5">
              Let's Connect
            </h3>

            <div className="flex flex-wrap justify-center md:justify-end gap-3">

              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                const isEmail = social.href.startsWith("mailto:");

                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target={isEmail ? undefined : "_blank"}
                    rel={
                      isEmail
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={social.name}
                    title={social.name}
                    whileHover={{ y: -4, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-11 h-11 rounded-xl flex items-center justify-center bg-white/5 border border-white/10 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-colors duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}

            </div>

            {/* Availability */}

            <div className="flex items-center gap-2 mt-5">
              <span className="relative flex w-2 h-2">

                <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-60 animate-ping" />

                <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />

              </span>

              <span className="text-xs font-medium text-emerald-400">
                Open to opportunities
              </span>
            </div>

            <p className="text-xs text-muted-foreground mt-3">
              Available for full-time roles
            </p>
          </motion.div>

        </div>

        {/* Footer Divider */}

        <div className="w-full h-px bg-linear-to-r from-transparent via-white/15 to-transparent mt-10 mb-6" />

        {/* Bottom Footer */}

        <div className="relative flex flex-col items-center justify-center gap-3 text-center">

          {/* Developer Credit */}

          <p className="flex flex-wrap items-center justify-center gap-1.5 text-sm text-muted-foreground">
            Designed & developed with

            <Heart
              className="w-4 h-4 text-pink-500 fill-pink-500/20"
              aria-hidden="true"
            />

            by

            <span className="text-white font-semibold">
              Shikha Soni
            </span>
          </p>

          {/* Technology Credit */}

          <p className="text-xs text-muted-foreground">
            Built with React, TypeScript, Tailwind CSS
            & Framer Motion.
          </p>

          {/* Copyright */}

          <p className="text-xs text-muted-foreground">
            © {currentYear} Shikha Soni. All rights reserved.
          </p>

          {/* Back To Top */}

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Back to top"
            className="mt-2 md:mt-0 md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 text-xs font-medium text-muted-foreground hover:text-white hover:border-primary/40 hover:bg-primary/10 transition-colors duration-300 cursor-pointer"
          >
            Back to top
            <ArrowUp className="w-4 h-4 text-primary" />
          </motion.button>

        </div>

      </div>
    </footer>
  );
}