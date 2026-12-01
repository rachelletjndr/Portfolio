import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BadgeCheck,
  Layers,
  Smartphone,
  Kanban,
  BarChart3,
  Sparkles,
  ZoomIn,
} from 'lucide-react';
import {
  SkillCategory,
  CertificationItem,
  MediaGalleryItem,
} from '../data/portfolioData';

interface SkillsCertificationsSectionProps {
  skillCategories: SkillCategory[];
  certifications: CertificationItem[];
  onOpenLightbox: (item: MediaGalleryItem) => void;
}

export const SkillsCertificationsSection: React.FC<SkillsCertificationsSectionProps> = ({
  skillCategories,
  certifications,
  onOpenLightbox,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const getCategoryIcon = (id: string) => {
    if (id.includes('design')) return <Layers className="h-4 w-4 text-[var(--pink-accent)]" />;
    if (id.includes('ios')) return <Smartphone className="h-4 w-4 text-[var(--pink-accent)]" />;
    if (id.includes('pm')) return <Kanban className="h-4 w-4 text-[var(--pink-accent)]" />;
    if (id.includes('data')) return <BarChart3 className="h-4 w-4 text-[var(--pink-accent)]" />;
    return <Sparkles className="h-4 w-4 text-[var(--pink-accent)]" />;
  };

  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 7 Columns: Core Capabilities */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--pink-accent)]">
                03 // CORE CAPABILITIES
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                Skills & Domain Expertise
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {skillCategories.map((group, idx) => (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: shouldReduceMotion ? 0 : idx * 0.05 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm transition-all duration-300 hover:border-[var(--pink-accent)] hover:shadow-rose-lift"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--pink-tint)] border border-[var(--border-subtle)]">
                      {getCategoryIcon(group.id)}
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-[var(--text-primary)]">{group.title}</h3>
                      <p className="text-[11px] text-[var(--text-secondary)]">{group.subtitle}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--pink-accent)] hover:bg-[var(--pink-tint)] hover:text-[var(--pink-berry)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right 5 Columns: Compact Certifications List */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--pink-accent)]">
                LICENSES & CREDENTIALS
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                Certifications
              </h2>
            </div>

            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm divide-y divide-[var(--border-subtle)]">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {cert.certificateImage ? (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox({
                            url: cert.certificateImage!,
                            caption: `${cert.name} — ${cert.authority}`,
                          })
                        }
                        className="group relative h-11 w-14 shrink-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--pink-tint)]"
                        title="Click to view certificate"
                      >
                        <img
                          src={cert.certificateImage}
                          alt={cert.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-[#18181B]/0 group-hover:bg-[#18181B]/30 flex items-center justify-center transition-colors">
                          <ZoomIn className="h-3.5 w-3.5 text-white opacity-0 group-hover:opacity-100" />
                        </div>
                      </button>
                    ) : (
                      <span className="inline-flex h-11 w-14 shrink-0 items-center justify-center rounded-xl bg-[var(--pink-tint)] border border-[var(--border-subtle)] text-[var(--pink-accent)]">
                        <BadgeCheck className="h-5 w-5" />
                      </span>
                    )}

                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-[var(--text-primary)] truncate">{cert.name}</h4>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {cert.authority} {cert.startedOn ? `• ${cert.startedOn}` : ''}
                      </p>
                    </div>
                  </div>

                  {cert.certificateImage && (
                    <div className="shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox({
                            url: cert.certificateImage!,
                            caption: `${cert.name} — ${cert.authority}`,
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-full bg-[var(--pink-tint)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--pink-accent)] hover:bg-[var(--pink-soft)]"
                      >
                        <span>View</span>
                        <ZoomIn className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
