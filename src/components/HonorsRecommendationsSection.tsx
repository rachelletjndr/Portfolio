import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Trophy, Users, ArrowUpRight, Calendar, ZoomIn } from 'lucide-react';
import { HonorItem, MediaGalleryItem } from '../data/portfolioData';

interface HonorsRecommendationsSectionProps {
  honors: HonorItem[];
  onOpenRelatedProject: (projectId: string) => void;
  onOpenLightbox: (item: MediaGalleryItem) => void;
}

export const HonorsRecommendationsSection: React.FC<HonorsRecommendationsSectionProps> = ({
  honors,
  onOpenRelatedProject,
  onOpenLightbox,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="awards" className="py-16 sm:py-20 bg-[var(--bg-section-tint)] border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--pink-accent)]">
            04 // HONORS & RECOGNITION
          </p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            National Competition Wins
          </h2>
        </motion.div>

        {/* Honors & Awards Cards */}
        {honors && honors.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {honors.map((honor, idx) => (
              <motion.div
                key={honor.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : idx * 0.08 }}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                className="relative flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm transition-all hover:border-[var(--pink-accent)] hover:shadow-rose-lift"
              >
                <div>
                  {honor.coverImage && (
                    <div
                      onClick={() =>
                        onOpenLightbox({
                          url: honor.coverImage!,
                          caption: `${honor.title} — ${honor.issuer}`,
                        })
                      }
                      className="group relative mb-4 aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--pink-tint)]"
                    >
                      <img
                        src={honor.coverImage}
                        alt={honor.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <button
                        type="button"
                        className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-surface-alpha)] backdrop-blur-sm text-[var(--text-primary)] shadow-sm transition-transform group-hover:scale-110"
                        aria-label="Zoom award photo"
                      >
                        <ZoomIn className="h-4 w-4 text-[var(--pink-accent)]" />
                      </button>
                    </div>
                  )}

                  {honor.gallery && honor.gallery.length > 1 && (
                    <div className="mb-3 flex items-center gap-2">
                      {honor.gallery.map((img) => (
                        <button
                          key={img.url}
                          type="button"
                          onClick={() => onOpenLightbox(img)}
                          className="group relative h-11 w-16 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--pink-tint)] hover:border-[var(--pink-accent)]"
                          title={img.caption}
                        >
                          <img
                            src={img.url}
                            alt={img.caption}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--pink-tint)] border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--pink-berry)]">
                      <Trophy className="h-3 w-3 text-[var(--pink-accent)]" />
                      <span>{honor.issuer}</span>
                    </div>

                    {honor.issuedOn && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-secondary)]">
                        <Calendar className="h-3 w-3 text-[var(--pink-accent)]" />
                        {honor.issuedOn}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-base font-extrabold text-[var(--text-primary)]">{honor.title}</h3>

                  {honor.description && (
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                      {honor.description}
                    </p>
                  )}
                </div>

                {(honor.collaborators?.length || honor.relatedProjectId) && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5">
                    {honor.collaborators && honor.collaborators.length > 0 ? (
                      <div className="flex items-center gap-1 font-mono text-[10px] text-[var(--text-secondary)]">
                        <Users className="h-3 w-3 text-[var(--pink-accent)]" />
                        <span className="font-semibold text-[var(--pink-berry)]">
                          {honor.collaborators.join(' & ')}
                        </span>
                      </div>
                    ) : (
                      <span />
                    )}

                    {honor.relatedProjectId && (
                      <button
                        type="button"
                        onClick={() => onOpenRelatedProject(honor.relatedProjectId!)}
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--pink-accent)] hover:text-[var(--pink-berry)]"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
