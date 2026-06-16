"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectGallery from "@/components/ui/ProjectGallery";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const THUMB_COLORS: Record<string, { from: string; to: string }> = {
  tymiy:                { from: "#C0603A", to: "#A04E2E" },
  "fake-job-detection": { from: "#7c3aed", to: "#5b21b6" },
  lastbite:             { from: "#1e7a42", to: "#145c30" },
  "stock-forecasting":  { from: "#8E8AA0", to: "#6E6A80" },
};

function ProjectCard({
  project,
  index,
  inView,
}: {
  project: (typeof projects)[number];
  index: number;
  inView: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const colors = THUMB_COLORS[project.id] ?? { from: "#8E8AA0", to: "#6E6A80" };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.7, ease: EASE, delay: index * 0.1 }}
      whileHover={
        prefersReduced
          ? {}
          : { scale: 1.04, transition: { duration: 0.25, ease: EASE } }
      }
      className="flex flex-col rounded-2xl border border-[var(--color-card-border)] bg-[var(--color-card)] backdrop-blur-md p-6 hover:border-white/28 hover:bg-white/14 hover:shadow-[0_8px_40px_rgba(232,196,160,0.18)] transition duration-300 group"
      style={{ transformOrigin: "center" }}
    >
      <ProjectGallery
        images={project.images ?? []}
        title={project.title}
        portrait={project.portrait}
        imageMode={project.imageMode}
        fallbackFrom={colors.from}
        fallbackTo={colors.to}
      />

      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <p className="text-xs font-semibold text-[var(--color-text-secondary)] mb-1 tracking-wide uppercase">
            {project.role}
          </p>
          <h3 className="font-display font-light text-xl text-[var(--color-text-primary)] tracking-[0.02em]">
            {project.title}
          </h3>
        </div>
        <div className="flex items-center gap-2 shrink-0 mt-1">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              <Github size={16} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-3">
        {project.problem}
      </p>

      <p className="text-xs text-[var(--color-text-muted)] leading-relaxed mb-5 italic">
        {project.outcome}
      </p>

      <div className="mt-auto flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-0.5 rounded-full text-xs font-medium border border-[var(--color-card-border)] bg-white/5 text-[var(--color-text-secondary)]"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  const featured = projects.filter((p) => p.featured);

  return (
    <section
      id="projects"
      className="py-[var(--spacing-section)]"
      /* Transparent — the fixed luminous mesh shows through */
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-14 max-w-xl"
        >
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--color-text-secondary)] mb-3">
            Selected work
          </p>
          <h2 className="font-display font-light text-5xl sm:text-6xl text-[var(--color-text-primary)] leading-tight tracking-[0.02em]">
            Things I&apos;ve built
            <br />and shipped.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {featured.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i + 1}
              inView={inView}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/Rangga27-hub"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            <Github size={15} />
            See more on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
