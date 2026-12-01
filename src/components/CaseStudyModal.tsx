import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  X,
  Trophy,
  Users,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Layers,
  Target,
  Compass,
  Award,
  ZoomIn,
  Images,
  ChevronLeft,
  ChevronRight,
  Play,
  AlertCircle,
  Lightbulb,
} from 'lucide-react';
import { ProjectItem, MediaGalleryItem } from '../data/portfolioData';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenLightbox: (item: MediaGalleryItem) => void;
}

type ModalTab = 'overview' | 'features' | 'decisions' | 'outcome';

const MODAL_TABS: { id: ModalTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'features', label: 'Key Flows & Features' },
  { id: 'decisions', label: 'Decisions & Tech' },
  { id: 'outcome', label: 'Outcome & Role' },
];

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onOpenLightbox,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedSlideIndex, setSelectedSlideIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [activeFeatureId, setActiveFeatureId] = useState<string | null>(null);

  const galleryLength = project?.gallery?.length ?? 0;
  const interactiveFeatures = project?.caseStudy.interactiveFeatures || [];

  useEffect(() => {
    setSelectedSlideIndex(0);
    setActiveTab('overview');
    setActiveFeatureId(project?.caseStudy.interactiveFeatures?.[0]?.id || null);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && galleryLength > 1) {
        setSelectedSlideIndex((prev) => (prev + 1) % galleryLength);
      } else if (e.key === 'ArrowLeft' && galleryLength > 1) {
        setSelectedSlideIndex((prev) => (prev - 1 + galleryLength) % galleryLength);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose, galleryLength]);

  const activeGalleryItem =
    project?.gallery && project.gallery.length > 0
      ? project.gallery[selectedSlideIndex] || project.gallery[0]
      : null;

  const activeFeature =
    interactiveFeatures.find((f) => f.id === activeFeatureId) || interactiveFeatures[0] || null;

  const handlePrevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (galleryLength <= 1) return;
    setSelectedSlideIndex((prev) => (prev - 1 + galleryLength) % galleryLength);
  };

  const handleNextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (galleryLength <= 1) return;
    setSelectedSlideIndex((prev) => (prev + 1) % galleryLength);
  };

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 dark:bg-black/75 backdrop-blur-sm"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 28,
              scale: shouldReduceMotion ? 1 : 0.97,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 20,
              scale: shouldReduceMotion ? 1 : 0.97,
            }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 sm:p-8 shadow-2xl"
          >
            {/* Header Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[var(--pink-accent)]">
                    CASE STUDY // {project.index}
                  </span>
                  <span className="rounded-full bg-[var(--pink-tint)] border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--pink-berry)]">
                    {project.category}
                  </span>
                  {project.timeframe && (
                    <span className="font-mono text-xs text-[var(--text-secondary)]">{project.timeframe}</span>
                  )}
                </div>
                <h2
                  id="modal-project-title"
                  className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]"
                >
                  {project.title}
                </h2>
                <p className="mt-1 text-sm sm:text-base font-medium text-[var(--text-secondary)]">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--pink-accent)] hover:bg-[var(--pink-tint)] hover:text-[var(--pink-accent)] focus:outline-none focus:ring-2 focus:ring-[#E11D48]/40"
                aria-label="Close case study modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Award / Release Ribbon */}
            {project.awardBadge && (
              <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--pink-tint)] px-4 py-3 text-sm font-bold text-[var(--pink-berry)]">
                <Trophy className="h-4 w-4 shrink-0 text-[var(--pink-accent)]" />
                <span>{project.awardBadge}</span>
              </div>
            )}

            {/* Interactive Media Stage (Gallery Carousel + Video Support) */}
            {project.gallery && project.gallery.length > 0 && activeGalleryItem && (
              <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-[var(--pink-berry)]">
                    <Images className="h-4 w-4 text-[var(--pink-accent)]" />
                    <span>
                      Preview Stage ({selectedSlideIndex + 1} / {project.gallery.length})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(activeGalleryItem)}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--pink-tint)] px-3 py-1 font-mono text-xs font-semibold text-[var(--pink-accent)] hover:bg-[var(--pink-soft)]"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                    <span>Full Screen</span>
                  </button>
                </div>

                <div
                  onClick={() => {
                    if (activeGalleryItem.type !== 'video') {
                      onOpenLightbox(activeGalleryItem);
                    }
                  }}
                  className={`group relative flex min-h-[210px] max-h-[360px] w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#18181B]/5 ${activeGalleryItem.type === 'video' ? '' : 'cursor-pointer'
                    }`}
                >
                  <AnimatePresence mode="wait">
                    {activeGalleryItem.type === 'video' ? (
                      <motion.video
                        key={activeGalleryItem.url}
                        src={activeGalleryItem.url}
                        poster={activeGalleryItem.poster}
                        controls
                        playsInline
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="max-h-[350px] w-full rounded-lg object-contain bg-black"
                      />
                    ) : (
                      <motion.img
                        key={activeGalleryItem.url}
                        src={activeGalleryItem.url}
                        alt={activeGalleryItem.caption}
                        initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.98 }}
                        transition={{ duration: 0.22 }}
                        className="max-h-[350px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    )}
                  </AnimatePresence>

                  {galleryLength > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevSlide}
                        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-surface-alpha)] backdrop-blur-sm border border-[var(--border-subtle)] text-[var(--text-primary)] shadow-md transition-all hover:bg-[var(--pink-accent)] hover:text-white hover:border-[var(--pink-accent)]"
                        aria-label="Previous media"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextSlide}
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-surface-alpha)] backdrop-blur-sm border border-[var(--border-subtle)] text-[var(--text-primary)] shadow-md transition-all hover:bg-[var(--pink-accent)] hover:text-white hover:border-[var(--pink-accent)]"
                        aria-label="Next media"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>
                <p className="mt-2 text-center font-mono text-[11px] text-[var(--text-secondary)]">
                  {activeGalleryItem.caption}
                </p>

                {project.gallery.length > 1 && (
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                    {project.gallery.map((item, idx) => {
                      const isCurrent = idx === selectedSlideIndex;
                      const thumbSrc =
                        item.type === 'video' ? item.poster || project.coverImage : item.url;
                      return (
                        <button
                          key={item.url}
                          type="button"
                          onClick={() => setSelectedSlideIndex(idx)}
                          className={`relative h-12 w-18 overflow-hidden rounded-xl border-2 transition-all ${isCurrent
                            ? 'border-[var(--pink-accent)] ring-2 ring-[var(--pink-soft)] scale-105'
                            : 'border-[var(--border-subtle)] opacity-65 hover:opacity-100'
                            }`}
                        >
                          {thumbSrc && (
                            <img
                              src={thumbSrc}
                              alt={item.caption}
                              className="h-full w-20 object-cover"
                            />
                          )}
                          {item.type === 'video' && (
                            <span className="absolute inset-0 flex items-center justify-center bg-[#18181B]/45">
                              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--pink-accent)] text-white shadow-sm">
                                <Play className="h-3 w-3 fill-white ml-0.5" />
                              </span>
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 1. Interactive 4-Tab Case Study Stage Switcher */}
            <div className="mt-6">
              <div
                className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 shadow-sm"
                role="tablist"
                aria-label="Case study sections"
              >
                {MODAL_TABS.map((tab) => {
                  const isSelected = activeTab === tab.id;
                  const showFeatureCount =
                    tab.id === 'features' && interactiveFeatures.length > 0;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative flex-1 min-w-[130px] rounded-xl px-3.5 py-2.5 text-xs font-bold transition-colors focus:outline-none ${isSelected ? 'text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="caseStudyStageTab"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-[var(--pink-accent)] shadow-sm"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
                        <span>{tab.label}</span>
                        {showFeatureCount && (
                          <span
                            className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                              isSelected
                                ? 'bg-white/20 text-white'
                                : 'bg-[var(--pink-tint)] text-[var(--pink-berry)]'
                            }`}
                          >
                            {interactiveFeatures.length}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Tab Panel Content */}
              <div className="mt-4 min-h-[210px]">
                <AnimatePresence mode="wait">
                  {activeTab === 'overview' && (
                    <motion.div
                      key="tab-overview"
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                    >
                      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[var(--pink-berry)]">
                          <Compass className="h-4 w-4 text-[var(--pink-accent)]" />
                          <span>Context & Background</span>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {project.caseStudy.context}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[var(--pink-berry)]">
                          <Target className="h-4 w-4 text-[var(--pink-accent)]" />
                          <span>Problem Statement</span>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {project.caseStudy.problemStatement}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'features' && (
                    <motion.div
                      key="tab-features"
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      {/* Interactive Feature Explorer (e.g., Zeneat & StrumMeng) */}
                      {interactiveFeatures.length > 0 && activeFeature ? (
                        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[var(--pink-berry)]">
                              <Sparkles className="h-4 w-4 text-[var(--pink-accent)]" />
                              <span>Feature Breakdown</span>
                            </div>
                            <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                              Click a feature to inspect pain point → UX solution
                            </span>
                          </div>

                          {/* Feature Selector Pills */}
                          <div className="flex flex-wrap gap-2">
                            {interactiveFeatures.map((feat) => {
                              const isCurrent = feat.id === activeFeature.id;
                              return (
                                <motion.button
                                  key={feat.id}
                                  type="button"
                                  onClick={() => setActiveFeatureId(feat.id)}
                                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                                  className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                                    isCurrent
                                      ? 'border-[var(--pink-accent)] bg-[var(--pink-accent)] text-white shadow-sm'
                                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--pink-accent)] hover:bg-[var(--pink-tint)]'
                                  }`}
                                >
                                  {feat.label}
                                </motion.button>
                              );
                            })}
                          </div>

                          {/* Selected Feature Pain-Point vs Solution Card */}
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={activeFeature.id}
                              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
                              transition={{ duration: 0.2 }}
                              className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--pink-tint)] p-4 space-y-3"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <h4 className="text-base font-extrabold text-[var(--text-primary)]">
                                  {activeFeature.label}
                                </h4>
                                <span className="rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--pink-berry)]">
                                  {activeFeature.shortTag}
                                </span>
                              </div>

                              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
                                  <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[var(--text-secondary)]">
                                    <AlertCircle className="h-3.5 w-3.5 text-[var(--pink-accent)]" />
                                    <span>User Pain Point</span>
                                  </p>
                                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                                    {activeFeature.painPoint}
                                  </p>
                                </div>

                                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
                                  <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[var(--pink-berry)]">
                                    <Lightbulb className="h-3.5 w-3.5 text-[var(--pink-accent)]" />
                                    <span>Product & UX Solution</span>
                                  </p>
                                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--text-primary)]">
                                    {activeFeature.solution}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--pink-berry)]">
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--pink-accent)]" />
                                <span>{activeFeature.impactSignal}</span>
                              </div>
                            </motion.div>
                          </AnimatePresence>
                        </div>
                      ) : (
                        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--pink-tint)] p-5">
                          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[var(--pink-berry)]">
                            <Sparkles className="h-4 w-4 text-[var(--pink-accent)]" />
                            <span>Key Flows & Product Highlights</span>
                          </div>
                          <ul className="mt-3 space-y-2.5">
                            {project.caseStudy.keyHighlights.map((highlight, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-primary)]"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--pink-accent)]" />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {activeTab === 'decisions' && (
                    <motion.div
                      key="tab-decisions"
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
                    >
                      <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[var(--pink-berry)]">
                        <Layers className="h-4 w-4 text-[var(--pink-accent)]" />
                        <span>Design & Technical Decisions</span>
                      </div>
                      <ul className="mt-3.5 space-y-3">
                        {project.caseStudy.processAndDecisions.map((step, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                          >
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--pink-tint)] font-mono text-[11px] font-bold text-[var(--pink-accent)]">
                              {idx + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}

                  {activeTab === 'outcome' && (
                    <motion.div
                      key="tab-outcome"
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      {/* Role, Organization & Collaborators */}
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {project.role && (
                          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                            <p className="font-mono text-[11px] uppercase text-[var(--text-secondary)]">
                              My Role
                            </p>
                            <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">{project.role}</p>
                          </div>
                        )}
                        {project.organization && (
                          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                            <p className="font-mono text-[11px] uppercase text-[var(--text-secondary)]">
                              Context / Event
                            </p>
                            <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                              {project.organization}
                            </p>
                          </div>
                        )}
                        {project.collaborators && project.collaborators.length > 0 && (
                          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                            <p className="font-mono text-[11px] uppercase text-[var(--text-secondary)] flex items-center gap-1">
                              <Users className="h-3 w-3 text-[var(--pink-accent)]" />
                              <span>Teammates</span>
                            </p>
                            <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                              {project.collaborators.map((c) => c.name).join(', ')}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Outcomes */}
                      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[var(--pink-berry)]">
                          <Award className="h-4 w-4 text-[var(--pink-accent)]" />
                          <span>Outcomes & Recognition</span>
                        </div>
                        <ul className="mt-3 space-y-2">
                          {project.caseStudy.outcomesAndImpact.map((outcome, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm font-medium leading-relaxed text-[var(--text-primary)]"
                            >
                              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--pink-accent)]" />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Footer Tools & Actions */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-[var(--pink-tint)] border border-[var(--border-subtle)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--pink-berry)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {project.links?.repoOrDemoUrl && (
                  <a
                    href={project.links.repoOrDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--pink-accent)] hover:bg-[var(--pink-tint)]"
                  >
                    <span>Open Live Link</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--pink-accent)]" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-[var(--pink-accent)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--pink-accent-hover)] focus:outline-none focus:ring-2 focus:ring-[#E11D48]/40"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
