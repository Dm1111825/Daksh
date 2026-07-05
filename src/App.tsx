import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { projects, skills } from "./data";
import Navbar from "./components/Navbar";
import ProjectCard from "./components/ProjectCard";
import SkillChip from "./components/SkillChip";
import { Mail, Linkedin, Copy, Check, ArrowDown, Database, Cpu, Layout } from "lucide-react";

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("dakshmalhotra014@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col font-sans antialiased overflow-x-hidden">
      {/* 50ms transition and scroll tracking Nav */}
      <Navbar />

      {/* 1. Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center hero-gradient px-6 md:px-12 text-center pt-20"
      >
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-serif text-5xl md:text-8xl leading-none tracking-tight text-on-surface"
          >
            Daksh <span className="italic text-primary font-normal">Malhotra</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-lg md:text-2xl text-on-surface-variant max-w-3xl mx-auto font-light leading-relaxed px-2 md:px-6"
          >
            Business Analyst who turns <span className="font-semibold text-secondary">messy data</span> into <span className="font-semibold text-primary">automated dashboards</span> and decisions — SQL, Power BI, and <span className="font-semibold text-secondary">30–40% less manual reporting</span>.
          </motion.p>

          {/* Visual stat blocks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-3 gap-4 max-w-lg mx-auto pt-4"
          >
            <div className="bg-surface-container-low p-3.5 rounded-lg border border-primary/5 text-center">
              <div className="text-xl md:text-2xl font-bold text-primary font-serif">35%</div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-secondary/60">Manual Effort Saved</div>
            </div>
            <div className="bg-surface-container-low p-3.5 rounded-lg border border-primary/5 text-center">
              <div className="text-xl md:text-2xl font-bold text-primary font-serif">18%</div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-secondary/60">Escalation Drop</div>
            </div>
            <div className="bg-surface-container-low p-3.5 rounded-lg border border-primary/5 text-center">
              <div className="text-xl md:text-2xl font-bold text-primary font-serif">8+</div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-secondary/60">Core BA KPIs</div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="pt-6"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 border-2 border-primary text-primary px-8 py-3.5 rounded-full font-bold text-xs tracking-widest uppercase hover:bg-primary hover:text-on-primary transition-all duration-300 shadow-sm hover:shadow-md group"
            >
              Explore Work
              <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. Projects Section */}
      <section
        id="projects"
        className="py-16 md:py-32 px-6 md:px-12 max-w-[1140px] mx-auto w-full"
      >
        <div className="mb-16 text-center md:text-left space-y-2">
          <span className="text-xs font-bold text-primary tracking-[0.25em] block uppercase">
            Case Studies
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-on-surface font-medium">
            Impactful Outcomes
          </h2>
          <div className="h-1 w-16 bg-primary/20 rounded mt-4 mx-auto md:mx-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </section>

      {/* 3. Skills Section */}
      <section
        id="skills"
        className="py-16 md:py-32 bg-surface-container-highest/20 px-6 md:px-12 w-full border-y border-primary/5"
      >
        <div className="max-w-[1140px] mx-auto">
          <div className="mb-14 text-center space-y-2">
            <span className="text-xs font-bold text-primary tracking-[0.25em] block uppercase">
              Expertise
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-on-surface font-medium">
              Core Competencies
            </h2>
            <p className="text-on-surface-variant text-sm max-w-md mx-auto">
              Rigorous analytical tools and modern software methodologies combined to deliver automated workflows.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto px-4">
            {skills.map((skill, index) => (
              <SkillChip key={skill} skill={skill} index={index} />
            ))}
          </div>

          {/* Quick core capability pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16 pt-12 border-t border-primary/10">
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-surface rounded-xl border border-primary/10 text-primary">
                <Database className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-secondary text-sm uppercase tracking-wider mb-1">Advanced Querying</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Segmenting cohorts, aggregate metrics, and authoring clean CTE joins & database schemas.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-surface rounded-xl border border-primary/10 text-primary">
                <Layout className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-secondary text-sm uppercase tracking-wider mb-1">Interactive BI</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Designing robust, star-schema Power BI dashboards with DAX time-intelligence models.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-surface rounded-xl border border-primary/10 text-primary">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-secondary text-sm uppercase tracking-wider mb-1">Process Mapping</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Documenting as-is streams, identifying handoff bottlenecks, and designing to-be process maps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Contact Section */}
      <section
        id="contact"
        className="py-16 md:py-28 px-6 md:px-12 bg-inverse-surface text-surface w-full"
      >
        <div className="max-w-[1140px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left space-y-4 max-w-lg">
            <span className="text-xs font-bold text-primary-fixed-dim tracking-[0.25em] uppercase block">
              Get in touch
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-inverse-on-surface font-medium leading-tight">
              Let's connect.
            </h2>
            <p className="text-base text-inverse-on-surface/75 font-light leading-relaxed">
              Always open to strategic business analysis discussions, process automation initiatives, or new challenges.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 items-center w-full md:w-auto">
            {/* Click to copy / mailto card */}
            <div className="flex flex-col items-center sm:items-start gap-1 w-full sm:w-auto">
              <span className="text-[10px] font-bold tracking-widest text-primary-fixed-dim uppercase self-center sm:self-start opacity-70">
                Email Address
              </span>
              <div className="flex items-center gap-2 bg-[#2d2921] border border-surface/15 rounded-full px-5 py-3 group hover:border-primary-fixed-dim transition-all duration-300 w-full sm:w-auto justify-between">
                <a
                  href="mailto:dakshmalhotra014@gmail.com"
                  className="flex items-center gap-3 text-inverse-on-surface hover:text-primary-fixed-dim transition-colors"
                >
                  <Mail className="w-5 h-5 shrink-0 text-primary-fixed-dim" />
                  <span className="text-sm font-medium tracking-wide">
                    dakshmalhotra014@gmail.com
                  </span>
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 hover:bg-surface/10 rounded-full transition-colors text-inverse-on-surface/60 hover:text-primary-fixed-dim shrink-0 relative"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.div
                        key="check"
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ duration: 0.15 }}
                      >
                        <Check className="w-4 h-4 text-emerald-400" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="copy"
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ duration: 0.15 }}
                      >
                        <Copy className="w-4 h-4" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>

            {/* LinkedIn Link */}
            <div className="flex flex-col items-center sm:items-start gap-1 w-full sm:w-auto">
              <span className="text-[10px] font-bold tracking-widest text-primary-fixed-dim uppercase self-center sm:self-start opacity-70">
                Professional Network
              </span>
              <a
                href="https://www.linkedin.com/in/daksh-malhotra-825522218/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 bg-[#2d2921] border border-surface/15 rounded-full px-6 py-4 text-inverse-on-surface hover:text-primary-fixed-dim hover:border-primary-fixed-dim transition-all duration-300 w-full sm:w-auto"
              >
                <Linkedin className="w-5 h-5 text-primary-fixed-dim" />
                <span className="text-sm font-medium tracking-wide">
                  LinkedIn Profile
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-10 bg-surface-container-lowest border-t border-primary/10 px-6 md:px-12 mt-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center max-w-[1140px] mx-auto gap-4">
          <a
            href="#hero"
            className="font-serif text-2xl tracking-tight text-primary hover:opacity-90 transition-opacity"
          >
            Daksh<span className="italic font-light text-secondary">.</span>
          </a>
          <p className="text-xs font-bold tracking-widest text-on-surface-variant uppercase text-center sm:text-right opacity-80">
            © 2026 Business Analyst Portfolio. Rigor meets clarity.
          </p>
        </div>
      </footer>
    </div>
  );
}
