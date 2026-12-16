import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Link, Phone, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import toast from "react-hot-toast";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sending, setSending] = useState(false);

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (sending) return;

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      toast.error("Please fill in all fields.");
      return;
    }

    const accessKey =
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      toast.error("Contact form is not configured.");
      return;
    }

    setSending(true);

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
            subject: `New Portfolio Enquiry from ${formData.name.trim()}`,
            from_name: "Shikha Soni Portfolio",
            replyto: formData.email.trim(),
            botcheck:
              new FormData(e.currentTarget).get("botcheck") || "",
          }),
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        toast.success(
          "Message sent successfully! I'll get back to you soon."
        );

        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        toast.error(
          "Unable to send message. Please try again."
        );
      }
    } catch (error) {
      console.error("Contact form error:", error);

      toast.error(
        "Something went wrong. Please try again."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-10 md:py-14 px-5 sm:px-6 w-full max-w-5xl mx-auto relative z-10"
    >
      {/* Section Heading */}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10 md:mb-14"
      >
        <h2 className="text-4xl md:text-6xl font-bold mb-5">
          Let's Build{" "}
          <span className="text-gradient">
            Something
          </span>
        </h2>

        <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
          Open to Frontend Developer roles, freelance
          projects, and exciting collaborations.
          Let's talk!
        </p>
      </motion.div>

      {/* Main Contact Grid */}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-12 items-stretch">

        {/* Left Side - Contact Information */}

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2 min-w-0 flex flex-col gap-6"
        >

          {/* Email Card */}

          <a
            href="mailto:shikhasoni2209@gmail.com"
            className="flex flex-1 items-center gap-4 p-5 sm:p-6 rounded-3xl glass-panel hover:border-primary/50 transition-all duration-300 hover:bg-white/10 group"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Mail className="w-6 h-6 text-primary" />
            </div>

            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-muted-foreground mb-1 uppercase tracking-wider font-semibold">
                Email Me
              </p>

              <p className="text-sm sm:text-base font-medium text-white group-hover:text-primary transition-colors break-all">
                shikhasoni2209@gmail.com
              </p>
            </div>
          </a>

          {/* Phone Card */}

          <a
            href="tel:+916264968375"
            className="flex flex-1 items-center gap-4 p-5 sm:p-6 rounded-3xl glass-panel hover:border-secondary/50 transition-all duration-300 hover:bg-white/10 group"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
              <Phone className="w-6 h-6 text-secondary" />
            </div>

            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-muted-foreground mb-1 uppercase tracking-wider font-semibold">
                Call Me
              </p>

              <p className="text-sm sm:text-base font-medium text-white group-hover:text-secondary transition-colors">
                +91 6264968375
              </p>
            </div>
          </a>

          {/* LinkedIn Card */}

          <a
            href="https://www.linkedin.com/in/shikha-soni-2209/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center gap-4 p-5 sm:p-6 rounded-3xl glass-panel hover:border-accent/50 transition-all duration-300 hover:bg-white/10 group"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
              <Link className="w-6 h-6 text-accent" />
            </div>

            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-muted-foreground mb-1 uppercase tracking-wider font-semibold">
                LinkedIn
              </p>

              <p className="text-sm sm:text-base font-medium text-white group-hover:text-accent transition-colors">
                Shikha Soni
              </p>
            </div>
          </a>

          {/* Location Card */}

          <div className="flex flex-1 flex-col justify-center p-5 sm:p-6 rounded-3xl glass-panel border border-white/5">
            <p className="text-xs sm:text-sm text-muted-foreground mb-2 uppercase tracking-wider font-semibold">
              Location
            </p>

            <p className="text-sm sm:text-base text-white font-medium">
              Khandwa, Madhya Pradesh
            </p>

            <p className="text-muted-foreground text-sm mt-1">
              Open to remote & relocation
            </p>
          </div>

        </motion.div>

        {/* Right Side - Contact Form */}

        <motion.form
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="lg:col-span-3 min-w-0 p-6 sm:p-8 md:p-10 rounded-3xl glass-panel relative overflow-hidden flex flex-col gap-6 self-stretch"
        >

          {/* Spam Protection */}

          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          {/* Background Glow */}

          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-100 h-100 bg-primary/10 blur-[120px] rounded-full pointer-events-none"
          />

          {/* Name and Email */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 relative z-10 shrink-0">

            {/* Name */}

            <div className="flex flex-col gap-2 min-w-0">
              <label
                htmlFor="contact-name"
                className="text-sm font-medium text-white/80"
              >
                Your Name
              </label>

              <Input
                id="contact-name"
                name="name"
                required
                maxLength={100}
                disabled={sending}
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                placeholder="John Doe"
                className="h-12 w-full"
              />
            </div>

            {/* Email */}

            <div className="flex flex-col gap-2 min-w-0">
              <label
                htmlFor="contact-email"
                className="text-sm font-medium text-white/80"
              >
                Your Email
              </label>

              <Input
                id="contact-email"
                name="email"
                required
                type="email"
                maxLength={254}
                disabled={sending}
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                placeholder="john@example.com"
                className="h-12 w-full"
              />
            </div>

          </div>

          {/* Message Field */}

          <div className="flex flex-col flex-1 gap-2 relative z-10">
            <label
              htmlFor="contact-message"
              className="text-sm font-medium text-white/80"
            >
              Message
            </label>

            <Textarea
              id="contact-message"
              name="message"
              required
              rows={6}
              maxLength={5000}
              disabled={sending}
              value={formData.message}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  message: e.target.value,
                })
              }
              placeholder="Tell me about your project or opportunity..."
              className="w-full flex-1 min-h-[160px] resize-none"
            />
          </div>

          {/* Submit Button */}

          <Button
            type="submit"
            disabled={sending}
            className="w-full h-14 shrink-0 mt-auto text-base rounded-xl bg-linear-to-r from-primary to-secondary hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all relative z-10 border-0"
          >
            {sending ? "Sending..." : "Send Message"}

            <Send className="w-5 h-5 ml-2" />
          </Button>

        </motion.form>

      </div>
    </section>
  );
}