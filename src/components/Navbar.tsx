import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-surface/90 backdrop-blur-md shadow-sm border-b border-primary/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="flex justify-between items-center px-6 md:px-12 max-w-[1140px] mx-auto">
        <a
          href="#hero"
          className="font-serif text-2xl md:text-3xl tracking-tight text-primary hover:opacity-90 transition-opacity"
        >
          Daksh<span className="italic font-light text-secondary">.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 items-center">
          <a
            className="text-sm font-medium tracking-wide uppercase text-secondary hover:text-primary transition-colors"
            href="#hero"
          >
            Intro
          </a>
          <a
            className="text-sm font-medium tracking-wide uppercase text-secondary hover:text-primary transition-colors"
            href="#projects"
          >
            Projects
          </a>
          <a
            className="text-sm font-medium tracking-wide uppercase text-secondary hover:text-primary transition-colors"
            href="#skills"
          >
            Skills
          </a>
          <a
            className="text-sm font-medium tracking-wide uppercase text-secondary hover:text-primary transition-colors"
            href="#contact"
          >
            Contact
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-secondary hover:text-primary focus:outline-none transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Links Overlay */}
      {isOpen && (
        <div className="md:hidden bg-surface border-b border-primary/5 shadow-lg absolute top-full left-0 w-full px-6 py-6 flex flex-col gap-4 animate-fade-in">
          <a
            className="text-lg font-medium text-secondary hover:text-primary transition-colors"
            href="#hero"
            onClick={() => setIsOpen(false)}
          >
            Intro
          </a>
          <a
            className="text-lg font-medium text-secondary hover:text-primary transition-colors"
            href="#projects"
            onClick={() => setIsOpen(false)}
          >
            Projects
          </a>
          <a
            className="text-lg font-medium text-secondary hover:text-primary transition-colors"
            href="#skills"
            onClick={() => setIsOpen(false)}
          >
            Skills
          </a>
          <a
            className="text-lg font-medium text-secondary hover:text-primary transition-colors"
            href="#contact"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
