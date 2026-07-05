import { motion } from "motion/react";
import { Project } from "../types";
import { CheckCircle2, Terminal } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  index: number;
  key?: string;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="bg-surface-container-low p-8 rounded-xl border border-primary/5 hover:border-primary/20 transition-all duration-300 hover:shadow-md flex flex-col justify-between h-full group"
    >
      <div className="space-y-4">
        <div className="space-y-1">
          <span className="text-[11px] font-bold tracking-[0.15em] text-secondary/60 uppercase">
            {project.subtitle}
          </span>
          <h3 className="font-serif text-2xl group-hover:text-primary transition-colors duration-300 text-on-surface">
            {project.title}
          </h3>
        </div>

        <div className="inline-flex items-center gap-2 bg-primary/5 text-primary py-1 px-3 rounded-full text-sm font-semibold tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          {project.metric}
        </div>

        <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
          {project.description}
        </p>

        {project.outcome && (
          <div className="bg-surface p-3.5 rounded-lg border border-primary/5 flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="text-xs text-on-surface-variant font-medium">
              <span className="text-secondary block font-bold uppercase tracking-wider text-[10px] mb-0.5">Key Outcome</span>
              {project.outcome}
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 pt-6 border-t border-primary/10">
        <div className="flex items-center gap-1.5 mb-2.5 opacity-60">
          <Terminal className="w-3.5 h-3.5 text-secondary" />
          <span className="text-[11px] font-bold tracking-[0.1em] text-secondary uppercase">
            Tech Stack
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="text-xs font-semibold px-2.5 py-1 bg-surface-container-high text-secondary rounded-md hover:bg-primary/5 hover:text-primary transition-colors"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
