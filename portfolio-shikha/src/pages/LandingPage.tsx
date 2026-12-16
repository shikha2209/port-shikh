import { Cursor } from "../components/Cursor";
import { BackgroundBlobs } from "../components/BackgroundBlobs";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Projects } from "../components/Projects";
import { Skills } from "../components/Skills";
import { Journey } from "../components/Journey";
import { Blogs } from "../components/Blogs";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";
import { Chatbot } from "../components/Chatbot";

export default function LandingPage() {
  return (
<div className="portfolio-background min-h-screen text-foreground font-sans relative">      {/* Global Decorators */}
      <Cursor />
      <BackgroundBlobs />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="flex flex-col gap-0 overflow-hidden">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Blogs />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
      <Chatbot />
    </div>
  );
}