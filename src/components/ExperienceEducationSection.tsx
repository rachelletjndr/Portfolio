import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  GraduationCap,
  Calendar,
  CheckCircle2,
  ZoomIn,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { ExperienceItem, EducationItem, MediaGalleryItem } from '../data/portfolioData';

interface ExperienceEducationSectionProps {
  experience: ExperienceItem[];
  education: EducationItem[];
  onOpenLightbox: (item: MediaGalleryItem) => void;
}

export const ExperienceEducationSection: React.FC<ExperienceEducationSectionProps> = ({
  experience,
  education,
  onOpenLightbox,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    experience.slice(0, 2).map((e) => e.id)
  );

  const allExpanded = expandedIds.length === experience.length;

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds(experience.slice(0, 2).map((e) => e.id));
    } else {
      setExpandedIds(experience.map((e) => e.id));
    }
  };

  return (
    <section
      id="experience"
      className="py-16 sm:py-20 bg-[var(--bg-section-tint)] border-y border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--pink-accent)]">
              02 // EXPERIENCE & LEADERSHIP
            </p>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Product, iOS & Organizational Roles
            </h2>
          </div>

          <motion.button
            type="button"
            onClick={toggleAll}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
            className="inline-flex self-start sm:self-auto items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs font-semibold text-[var(--pink-berry)] shadow-sm transition-colors hover:border-[var(--pink-accent)] hover:bg-[var(--pink-tint)]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--pink-accent)]" />
            <span>{allExpanded ? 'Compact View' : 'Expand All Roles'}</span>
          </motion.button>
        </motion.div>

        {/* Timeline Accordion */}
        <div className="mt-8 relative pl-6 border-l-2 border-[var(--border-subtle)] space-y-4">
          {experience.map((item, idx) => {
            const isExpanded = expandedIds.includes(item.id);
            const dateRange = `${item.startedOn} — ${item.finishedOn && item.finishedOn.trim() ? item.finishedOn : 'Present'
              }`;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: shouldReduceMotion ? 0 : idx * 0.04 }}
                className={`relative rounded-3xl border bg-[var(--bg-surface)] transition-all duration-300 ${isExpanded
                  ? 'border-[var(--pink-accent)] shadow-rose-sm'
                  : 'border-[var(--border-subtle)] shadow-sm hover:border-[var(--pink-accent)]'
                  }`}
              >
                {/* Rose Timeline Marker */}
                <span
                  className={`absolute -left-[31px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg-primary)] transition-colors ${isExpanded ? 'bg-[var(--pink-accent)] ring-4 ring-[var(--pink-tint)]' : 'bg-[var(--pink-berry)] opacity-60'
                    }`}
                  aria-hidden="true"
                />

                {/* Clickable Header */}
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isExpanded}
                  className="flex w-full items-start justify-between gap-4 p-5 sm:p-6 text-left focus:outline-none"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--pink-tint)] border border-[var(--border-subtle)] px-3 py-0.5 font-mono text-[11px] font-semibold text-[var(--pink-berry)]">
                        <Calendar className="h-3 w-3 text-[var(--pink-accent)]" />
                        <span>{dateRange}</span>
                      </span>
                      {item.employmentType && (
                        <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                          {item.employmentType}
                        </span>
                      )}
                      {item.photos && item.photos.length > 0 && !isExpanded && (
                        <span className="font-mono text-[10px] font-semibold text-[var(--pink-accent)]">
                          • {item.photos.length} photo{item.photos.length > 1 ? 's' : ''}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--pink-berry)]">
                      {item.companyName}
                    </p>
                  </div>

                  <span
                    className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${isExpanded
                      ? 'border-[var(--pink-accent)] bg-[var(--pink-tint)] text-[var(--pink-accent)] rotate-180'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                      }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                {/* Expandable Details */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0.01 : 0.28,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 sm:px-6 border-t border-[var(--border-subtle)] pt-4">
                        {item.highlights && item.highlights.length > 0 && (
                          <ul className="space-y-2">
                            {item.highlights.map((bullet, bIdx) => (
                              <li
                                key={bIdx}
                                className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pink-accent)]" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {item.photos && item.photos.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2.5">
                            {item.photos.map((photo) => (
                              <button
                                key={photo.url}
                                type="button"
                                onClick={() => onOpenLightbox(photo)}
                                className="group relative h-20 w-28 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--pink-tint)] shadow-sm transition-transform hover:scale-105 hover:border-[var(--pink-accent)]"
                                title={photo.caption}
                              >
                                <img
                                  src={photo.url}
                                  alt={photo.caption}
                                  loading="lazy"
                                  className="h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 bg-[#18181B]/0 transition-colors group-hover:bg-[#18181B]/30 flex items-center justify-center">
                                  <ZoomIn className="h-4 w-4 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                                </div>
                              </button>
                            ))}
                          </div>
                        )}

                        {item.skills && item.skills.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {item.skills.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Education Card */}
        {education.length > 0 && (
          <div className="mt-8">
            {education.map((edu) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-sm"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--pink-tint)] border border-[var(--border-subtle)] text-[var(--pink-accent)]">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-extrabold text-[var(--text-primary)]">{edu.schoolName}</h3>
                        <span className="rounded-full bg-[var(--pink-tint)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--pink-berry)]">
                          {edu.startDate} — {edu.endDate || 'Present'}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-[var(--pink-berry)]">{edu.degreeName}</p>
                      {edu.notes && (
                        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                          {edu.notes.map((note, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 text-[var(--pink-accent)]" />
                              {note}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {edu.activities && (
                    <div className="flex flex-wrap gap-1.5">
                      {edu.activities.map((act) => (
                        <span
                          key={act}
                          className="rounded-full bg-[var(--pink-tint)] border border-[var(--border-subtle)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--pink-berry)]"
                        >
                          {act}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
