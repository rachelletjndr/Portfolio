import React, { useMemo } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useMotionValue,
  useMotionTemplate,
} from 'framer-motion';
import { Trophy, ArrowUpRight, Sparkles, Play } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  activeCategory: string;
  onChangeCategory: (category: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const DEFAULT_CATEGORIES = ['All', 'UI/UX Design', 'iOS Development', 'Project Management'];

const ProjectCard: React.FC<{
  project: ProjectItem;
  onSelect: () => void;
  reduced: boolean | null;
}> = ({ project, onSelect, reduced }) => {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlightBg = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(225, 29, 72, 0.08), transparent 75%)`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: reduced ? 0 : 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      whileHover={reduced ? undefined : { y: -6 }}
      whileTap={reduced ? undefined : { scale: 0.99 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onClick={onSelect}
      className="group relative cursor-pointer flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm transition-all duration-300 hover:border-[var(--pink-accent)] hover:shadow-rose-lift"
    >
      {/* Subtle Cursor Spotlight Glow */}
      {!reduced && (
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlightBg }}
          aria-hidden="true"
        />
      )}

      <div className="relative z-10">
        {/* Cover Image */}
        {project.coverImage && (
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#F2E6EA] bg-[#FFF1F2]">
            <img
              src={project.coverImage}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            {project.awardBadge && (
              <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-[var(--bg-surface-alpha)] backdrop-blur-sm border border-[var(--border-subtle)] px-2.5 py-1 text-[10px] font-bold text-[var(--pink-berry)] shadow-sm">
                {project.awardBadge.toLowerCase().includes('app store') ? (
                  <Sparkles className="h-3 w-3 text-[#E11D48]" />
                ) : (
                  <Trophy className="h-3 w-3 text-[#E11D48]" />
                )}
                <span>
                  {project.badgeShortLabel ||
                    (project.awardBadge.toLowerCase().includes('app store')
                      ? 'Live on App Store'
                      : '1st Place Winner')}
                </span>
              </div>
            )}
            {project.gallery?.some((g) => g.type === 'video') && (
              <div className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#18181B]/80 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold text-white shadow-sm">
                <Play className="h-2.5 w-2.5 fill-white" />
                <span>Demo Video</span>
              </div>
            )}
          </div>
        )}

        {/* Title & Summary */}
        <div className="mt-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#BE185D]">
              {project.index} • {project.category}
            </span>
            {project.timeframe && (
              <span className="font-mono text-[11px] text-[#52525B]">{project.timeframe}</span>
            )}
          </div>

          <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-[#18181B] group-hover:text-[#E11D48] transition-colors">
            {project.title}
          </h3>
          <p className="mt-0.5 text-xs font-semibold text-[#52525B]">{project.subtitle}</p>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#52525B] line-clamp-2">
            {project.summary}
          </p>
        </div>
      </div>

      {/* Bottom Tags & Circular Arrow */}
      <div className="relative z-10 mt-5 flex items-center justify-between gap-2 border-t border-[#F2E6EA] pt-3.5">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-[#FFF1F2] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#BE185D]"
            >
              {tag}
            </span>
          ))}
        </div>

        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F2E6EA] bg-[#FFFDFD] text-[#18181B] transition-all duration-300 group-hover:border-[#E11D48] group-hover:bg-[#E11D48] group-hover:text-white group-hover:rotate-12">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </motion.article>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  activeCategory,
  onChangeCategory,
  onSelectProject,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const categories = useMemo(() => {
    const dynamicSet = new Set<string>(DEFAULT_CATEGORIES);
    projects.forEach((p) => {
      if (p.category && p.category.trim()) {
        dynamicSet.add(p.category.trim());
      }
    });
    return Array.from(dynamicSet);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <section id="work" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean, Balanced Section Header + Single-Row Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-xl">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#E11D48]">
              01 // FEATURED WORK
            </p>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl">
              Selected Projects & Case Studies
            </h2>
            <p className="mt-1.5 text-sm text-[#52525B]">
              Click any card to explore the full case study, key features, and project media.
            </p>
          </div>

          {/* Neat Single-Row Morphing Filter Pill */}
          <div className="max-w-full overflow-x-auto pb-1 lg:pb-0">
            <div
              className="inline-flex shrink-0 items-center gap-1 rounded-2xl border border-[#F2E6EA] bg-white p-1.5 shadow-sm"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onChangeCategory(category)}
                    className={`relative whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors focus:outline-none ${isActive ? 'text-white' : 'text-[#52525B] hover:text-[#18181B]'
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeProjectCategoryPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-0 rounded-xl bg-[#E11D48] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Clean 3-Column Grid */}
        <motion.div layout className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={() => onSelectProject(project)}
                reduced={shouldReduceMotion}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
