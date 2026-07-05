import { motion } from "motion/react";

interface SkillChipProps {
  skill: string;
  index: number;
  key?: string;
}

export default function SkillChip({ skill, index }: SkillChipProps) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -3, scale: 1.02 }}
      className="bg-surface px-6 py-2.5 rounded-full border border-primary/10 font-medium text-sm md:text-base text-secondary hover:border-primary hover:text-primary hover:shadow-sm cursor-default transition-colors duration-300 select-none shadow-sm"
    >
      {skill}
    </motion.span>
  );
}
