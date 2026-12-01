import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { ProfileData } from '../data/portfolioData';

interface NavbarProps {
  profile: ProfileData;
}

const navLinks = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Capabilities', href: '#skills' },
  { id: 'awards', label: 'Awards', href: '#awards' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ profile }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      const scrollPosition = window.scrollY + 180;
      let current = '';
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            current = link.id;
            break;
          }
        }
      }
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 80) {
        current = 'contact';
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Sleek Rose-Pink Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: shouldReduceMotion ? scrollYProgress : scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[var(--pink-soft)] via-[var(--pink-accent)] to-[var(--pink-berry)]"
        aria-hidden="true"
      />

      <header className="sticky top-0 z-40 w-full px-4 pt-3 sm:px-6 lg:px-8">
        <div
          className={`mx-auto max-w-6xl transition-all duration-300 rounded-2xl border ${scrolled
            ? 'bg-[var(--bg-surface-alpha)] backdrop-blur-md border-[var(--border-subtle)] shadow-rose-sm py-3 px-5'
            : 'bg-[var(--bg-nav-idle)] backdrop-blur-sm border-transparent py-3.5 px-4'
            }`}
        >
          <nav className="flex items-center justify-between" aria-label="Primary Navigation">
            {/* Brand Mark */}
            <a
              href="#"
              onClick={() => setActiveSection('')}
              className="group flex items-center gap-2 text-xl font-extrabold tracking-tight text-[var(--text-primary)] focus:outline-none"
            >
              <span>
                {profile.brandMark || 'Rachelle'}
                <span className="text-[var(--pink-accent)] transition-transform duration-200 inline-block group-hover:scale-125">
                  .
                </span>
              </span>
            </a>

            {/* Desktop Section Links with Smart Section Spy */}
            <div className="hidden md:flex items-center gap-0.5 rounded-full bg-[var(--pink-tint)] border border-[var(--border-subtle)] p-1">
              {navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors focus:outline-none ${isActive ? 'text-[var(--pink-berry)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavbarPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[var(--bg-surface)] shadow-sm border border-[var(--border-subtle)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Right CTA */}
            <div className="hidden md:flex items-center">
              <motion.a
                href="#contact"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--pink-accent)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-[var(--pink-accent-hover)] hover:shadow-rose-glow"
              >
                <span>Let’s Talk</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex md:hidden items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-primary)] hover:bg-[var(--pink-tint)]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="md:hidden overflow-hidden"
              >
                <div className="mt-3 flex flex-col gap-1.5 border-t border-[var(--border-subtle)] pt-3 pb-2">
                  {navLinks.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${isActive
                          ? 'bg-[var(--pink-tint)] text-[var(--pink-berry)] font-semibold'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--pink-tint)] hover:text-[var(--text-primary)]'
                          }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                  <div className="mt-2 pt-2 border-t border-[var(--border-subtle)]">
                    <a
                      href="#contact"
                      onClick={() => setMobileMenuOpen(false)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--pink-accent)] px-4 py-2.5 text-sm font-semibold text-white"
                    >
                      <span>Let’s Talk</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
};
