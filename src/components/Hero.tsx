import React, { useState, useRef, useEffect } from 'react';
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
  useInView,
} from 'framer-motion';
import {
  ArrowUpRight,
  Sparkles,
  Trophy,
  Award,
  Layers,
  Users,
  ZoomIn,
} from 'lucide-react';
import { ProfileData, MediaGalleryItem } from '../data/portfolioData';

interface HeroProps {
  profile: ProfileData;
  onOpenLightbox: (item: MediaGalleryItem) => void;
}

const AnimatedStatNumber: React.FC<{ value: string; reduced: boolean | null }> = ({
  value,
  reduced,
}) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const match = value.match(/^(\d+)(.*)$/);
  const targetNum = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : '';

  const [displayNum, setDisplayNum] = useState(targetNum !== null && !reduced ? 0 : targetNum);

  useEffect(() => {
    if (!isInView || targetNum === null || reduced) {
      setDisplayNum(targetNum);
      return;
    }

    const start = targetNum > 100 ? targetNum - 24 : 0;
    const duration = 850;
    const startTime = performance.now();

    let rafId: number;
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (targetNum - start) * eased);
      setDisplayNum(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, targetNum, reduced]);

  return (
    <p
      ref={ref}
      className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] tabular-nums"
    >
      {targetNum !== null ? `${displayNum ?? targetNum}${suffix}` : value}
    </p>
  );
};

export const Hero: React.FC<HeroProps> = ({ profile, onOpenLightbox }) => {
  const shouldReduceMotion = useReducedMotion();

  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 220, damping: 24 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [6, -6]);
  const rotateY = useTransform(smoothX, [0, 1], [-6, 6]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.04,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const statConfig = [
    { icon: <Trophy className="h-4 w-4 text-[var(--pink-accent)]" />, href: '#awards' },
    { icon: <Layers className="h-4 w-4 text-[var(--pink-accent)]" />, href: '#work' },
    { icon: <Sparkles className="h-4 w-4 text-[var(--pink-accent)]" />, href: '#experience' },
    { icon: <Users className="h-4 w-4 text-[var(--pink-accent)]" />, href: '#experience' },
  ];

  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-20">
      {/* Drifting Ambient Blush Glow Orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, 30, -20, 0],
                  y: [0, -25, 20, 0],
                  scale: [1, 1.06, 0.96, 1],
                }
          }
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background: 'radial-gradient(circle, var(--orb-1) 0%, transparent 70%)',
          }}
          className="absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full blur-3xl"
        />
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, -35, 25, 0],
                  y: [0, 25, -20, 0],
                  scale: [1, 0.95, 1.05, 1],
                }
          }
          transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background: 'radial-gradient(circle, var(--orb-2) 0%, transparent 70%)',
          }}
          className="absolute top-10 right-10 h-[380px] w-[380px] rounded-full blur-3xl"
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12"
        >
          {/* Main Hero Grid: Bold Editorial Title Left + Large Interactive 3D Portrait Right */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 shadow-rose-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--pink-accent)] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--pink-accent)]" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--pink-berry)]">
                    {profile.eyebrow}
                  </span>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-1">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                  {profile.fullName} — {profile.location}
                </p>
                <h1 className="text-5xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-[4.35rem] lg:leading-[1.03]">
                  <span className="block">{profile.heroTitleTop}</span>
                  <span className="block bg-gradient-to-r from-[var(--pink-accent)] to-[var(--pink-berry)] bg-clip-text text-transparent">
                    {profile.heroTitleBottom}
                  </span>
                </h1>
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]"
              >
                {profile.summary}
              </motion.p>

              {/* Primary CTA */}
              <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3.5 pt-2">
                <motion.a
                  href="#work"
                  whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--pink-accent)] px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-rose-sm transition-all hover:bg-[var(--pink-accent-hover)] hover:shadow-rose-glow"
                >
                  <span>View My Work</span>
                  <ArrowUpRight className="h-4 w-4" />
                </motion.a>
              </motion.div>
            </div>

            {/* Right 5 Columns: Large Editorial 3D-Tilt Portrait */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-5 relative"
              style={{ perspective: 1000 }}
            >
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                <motion.div
                  animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute -inset-3 rounded-[2.25rem] border border-dashed border-[var(--pink-accent)] opacity-30"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-6 -right-6 h-44 w-44 rounded-full bg-[var(--pink-soft)] opacity-70 blur-2xl -z-10"
                  aria-hidden="true"
                />

                <motion.div
                  ref={cardRef}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  style={
                    shouldReduceMotion
                      ? undefined
                      : {
                          rotateX,
                          rotateY,
                          transformStyle: 'preserve-3d',
                        }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                  onClick={() =>
                    onOpenLightbox({
                      url: profile.avatarUrl,
                      caption: `${profile.fullName} — Apple Developer Academy @ UC Surabaya`,
                    })
                  }
                  className="group relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-[2rem] border-2 border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-rose-lift"
                >
                  <img
                    src={profile.avatarUrl}
                    alt={profile.fullName}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />

                  {!shouldReduceMotion && (
                    <motion.div
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: useTransform(
                          [glareX, glareY],
                          ([x, y]) =>
                            `radial-gradient(circle at ${x} ${y}, rgba(255,241,242,0.28) 0%, transparent 60%)`
                        ),
                      }}
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/75 via-[#18181B]/10 to-transparent" />

                  <button
                    type="button"
                    className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-surface-alpha)] backdrop-blur-sm text-[var(--text-primary)] shadow-sm transition-transform group-hover:scale-110"
                    aria-label="Enlarge portrait"
                  >
                    <ZoomIn className="h-4 w-4 text-[var(--pink-accent)]" />
                  </button>

                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/25 bg-[#18181B]/75 backdrop-blur-md p-4 shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/90">
                          AVAILABLE FOR
                        </p>
                        <p className="mt-0.5 text-sm font-extrabold text-white">
                          Project Manager, iOS Developer, UI/UX Designer
                        </p>
                      </div>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                        <Award className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Interactive 4-Column Stats Banner */}
          <motion.div
            variants={itemVariants}
            className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-6 shadow-rose-sm"
          >
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {profile.quickStats.map((stat, idx) => {
                const cfg = statConfig[idx % statConfig.length];
                return (
                  <motion.a
                    key={stat.label}
                    href={cfg.href}
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                    className="group flex flex-col items-center rounded-2xl border border-transparent p-3.5 text-center transition-colors hover:border-[var(--border-subtle)] hover:bg-[var(--pink-tint)]"
                  >
                    <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--pink-tint)] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[var(--pink-soft)]">
                      {cfg.icon}
                    </div>
                    <AnimatedStatNumber value={stat.value} reduced={shouldReduceMotion} />
                    <p className="mt-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-secondary)] group-hover:text-[var(--pink-berry)] transition-colors">
                      {stat.label}
                    </p>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
