import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { portfolioData, ProjectItem, MediaGalleryItem } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceEducationSection } from './components/ExperienceEducationSection';
import { SkillsCertificationsSection } from './components/SkillsCertificationsSection';
import { HonorsRecommendationsSection } from './components/HonorsRecommendationsSection';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { LightboxModal } from './components/LightboxModal';
import { ToastNotification } from './components/ToastNotification';
import { useSystemTheme } from './hooks/useSystemTheme';

export function App() {
  useSystemTheme();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<MediaGalleryItem | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 460);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (message: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const handleOpenRelatedProject = (projectId: string) => {
    const found = portfolioData.projects.find((p) => p.id === projectId);
    if (found) {
      setSelectedProject(found);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300 selection:bg-[var(--pink-soft)] selection:text-[var(--pink-berry)]">
      {/* 1. Sticky Glassmorphic Navbar with Top Scroll Progress & Section Spy */}
      <Navbar profile={portfolioData.profile} />

      {/* Main Content */}
      <main>
        {/* 2. Hero Section */}
        <Hero
          profile={portfolioData.profile}
          onOpenLightbox={(item) => setLightboxItem(item)}
        />

        {/* 3. Featured Work */}
        <ProjectsSection
          projects={portfolioData.projects}
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* 4. Experience & Education */}
        <ExperienceEducationSection
          experience={portfolioData.experience}
          education={portfolioData.education}
          onOpenLightbox={(item) => setLightboxItem(item)}
        />

        {/* 5. Core Capabilities & Certifications */}
        <SkillsCertificationsSection
          skillCategories={portfolioData.skillCategories}
          certifications={portfolioData.certifications}
          onOpenLightbox={(item) => setLightboxItem(item)}
        />

        {/* 6. Honors & National Competition Wins */}
        <HonorsRecommendationsSection
          honors={portfolioData.honors}
          onOpenRelatedProject={handleOpenRelatedProject}
          onOpenLightbox={(item) => setLightboxItem(item)}
        />
      </main>

      {/* 7. Footer & Contact */}
      <Footer profile={portfolioData.profile} onShowToast={showToast} />

      {/* Floating Back-to-Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.06 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
            className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alpha)] text-[var(--pink-accent)] shadow-rose-lift backdrop-blur-md transition-colors hover:bg-[var(--pink-accent)] hover:text-white hover:border-[var(--pink-accent)]"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Toast Feedback */}
      <ToastNotification message={toastMessage} />

      {/* 4-Tab Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenLightbox={(item) => setLightboxItem(item)}
      />

      {/* Full-Screen Photo & Video Lightbox Modal */}
      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  );
}

export default App;
