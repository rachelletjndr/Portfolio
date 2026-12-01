import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Copy,
  Check,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Heart,
  Globe,
} from 'lucide-react';
import { ProfileData } from '../data/portfolioData';

interface FooterProps {
  profile: ProfileData;
  onShowToast: (message: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ profile, onShowToast }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopy = async (text: string, type: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // fallback
    }
    if (type === 'email') {
      setCopiedEmail(true);
      onShowToast(`Copied ${profile.email}`);
      setTimeout(() => setCopiedEmail(false), 2400);
    } else {
      setCopiedPhone(true);
      onShowToast(`Copied ${profile.phone}`);
      setTimeout(() => setCopiedPhone(false), 2400);
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] pt-16 pb-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean 3-Column Editorial Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          style={{
            backgroundImage:
              'linear-gradient(135deg, var(--card-gradient-from), var(--card-gradient-via), var(--card-gradient-to))',
          }}
          className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] p-8 sm:p-10 shadow-rose-lift"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Display Callout */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--pink-accent)]">
                05 // CONTACT
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-[1.08]">
                LET’S CREATE
                <span className="block text-[var(--pink-accent)]">SOMETHING</span>
                IMPACTFUL
              </h2>
            </div>

            {/* Middle Column: Short Availability Note + Primary Action */}
            <div className="lg:col-span-3 space-y-4">
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Currently open for Project Manager, iOS Developer, and UI/UX Designer roles or
                collaborations.
              </p>
              <motion.a
                href={`mailto:${profile.email}`}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--pink-accent)] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-rose-sm transition-all hover:bg-[var(--pink-accent-hover)]"
              >
                <span>Let’s Work Together</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            </div>

            {/* Right Column: Email, Phone, Location, LinkedIn */}
            <div className="lg:col-span-4 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8 space-y-3">
              {/* Email Row */}
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--pink-accent)] truncate"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--pink-accent)]" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <motion.button
                  type="button"
                  onClick={() => handleCopy(profile.email, 'email')}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--pink-berry)] hover:border-[var(--pink-accent)]"
                >
                  {copiedEmail ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </motion.button>
              </div>

              {/* Phone Row */}
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
                  className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--pink-accent)]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[var(--pink-accent)]" />
                  <span>{profile.phone}</span>
                </a>
                <motion.button
                  type="button"
                  onClick={() => handleCopy(profile.phone, 'phone')}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--pink-berry)] hover:border-[var(--pink-accent)]"
                >
                  {copiedPhone ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                </motion.button>
              </div>

              {/* Location Row */}
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--pink-accent)]" />
                <span>{profile.location}</span>
              </div>

              {/* LinkedIn Row */}
              <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                <Globe className="h-4 w-4 shrink-0 text-[var(--pink-accent)]" />
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--text-primary)] hover:text-[var(--pink-accent)]"
                >
                  linkedin.com/in/rachelletjandra
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Copyright Row */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-secondary)]">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[var(--text-primary)]">
              {profile.brandMark}
              <span className="text-[var(--pink-accent)]">.</span>
            </span>
            <span>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--text-primary)] hover:text-[var(--pink-accent)]"
            >
              LinkedIn
            </a>
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--text-primary)] hover:text-[var(--pink-accent)]"
              >
                GitHub
              </a>
            )}
            <span className="inline-flex items-center gap-1 text-[11px]">
              <Heart className="h-3 w-3 text-[var(--pink-accent)] fill-[var(--pink-accent)]" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
