import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Globe,
  Linkedin,
  Mail,
  Sparkles,
  Twitter,
} from 'lucide-react';
import { useTypingEffect } from '../hooks/useTypingEffect';

function AnimatedCounter({ target = 0, suffix = '+' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const end = Number(target) || 0;
    if (end <= 0) {
      setCount(0);
      return;
    }
    let start = 0;
    const duration = 1100;
    const stepTime = Math.max(20, Math.floor(duration / end));
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function HeroSection({ portfolio }) {
  const typingTitles = portfolio?.typingTitles?.length
    ? portfolio.typingTitles
    : ['Full-Stack Software Engineer', 'React & Node.js Developer'];
  const typedText = useTypingEffect(typingTitles);

  const socials = portfolio?.socials || {};
  const socialLinks = [
    { name: 'GitHub', url: socials.github, icon: Github },
    { name: 'LinkedIn', url: socials.linkedin, icon: Linkedin },
    { name: 'Twitter', url: socials.twitter, icon: Twitter },
    { name: 'Website', url: socials.website, icon: Globe },
    { name: 'Email', url: portfolio?.email ? `mailto:${portfolio.email}` : '', icon: Mail },
  ].filter((item) => Boolean(item.url));

  const stats = [
    { label: 'Years Experience', value: portfolio?.stats?.yearsExperience ?? 3 },
    { label: 'Projects Delivered', value: portfolio?.stats?.projectsCompleted ?? 24 },
    { label: 'Certifications', value: portfolio?.stats?.certificationsCount ?? 6 },
    { label: 'Technologies', value: portfolio?.stats?.technologiesMastered ?? 18 },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24"
    >
      {/* Ambient gradient orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-600/20" />
        <div className="absolute top-24 right-1/5 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl dark:bg-cyan-500/15" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/90 px-4 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{portfolio?.availabilityText || 'Available for New Opportunities'}</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{' '}
              <span className="gradient-text">{portfolio?.fullName || 'Alex Mercer'}</span>
            </h1>

            <p className="mt-3 text-xl font-semibold text-slate-700 dark:text-slate-200 sm:text-2xl">
              {portfolio?.title || 'Senior Full-Stack Software Engineer'}
            </p>

            {/* Animated Typing Effect */}
            <div className="mt-3 flex h-8 items-center font-mono text-base font-medium text-indigo-600 dark:text-cyan-400 sm:text-lg">
              <span>&gt; {typedText}</span>
              <span className="ml-1 inline-block h-5 w-0.5 animate-pulse bg-indigo-500 dark:bg-cyan-400" />
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {portfolio?.shortBio ||
                'Building scalable full-stack web applications with React, Node.js, Express, and MongoDB.'}
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:shadow-indigo-500/40"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={portfolio?.resumeUrl || '/resume.pdf'}
                download="Alex_Mercer_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur transition hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>

            {/* Social Icons */}
            {socialLinks.length > 0 && (
              <div className="mt-8 flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Connect:
                </span>
                {socialLinks.map(({ name, url, icon: Icon }) => (
                  <a
                    key={name}
                    href={url}
                    target={name === 'Email' ? undefined : '_blank'}
                    rel={name === 'Email' ? undefined : 'noreferrer'}
                    aria-label={name}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-600 transition hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex justify-center lg:col-span-5"
          >
            <div className="relative">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-indigo-500 via-violet-500 to-cyan-400 opacity-30 blur-xl dark:opacity-40" />
              <div className="glass-card relative rounded-3xl p-4 sm:p-5">
                <div className="overflow-hidden rounded-2xl bg-slate-900">
                  <img
                    src={portfolio?.profileImage || '/images/profile-avatar.svg'}
                    alt={portfolio?.fullName || 'Profile'}
                    className="h-72 w-72 object-cover sm:h-80 sm:w-80"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-100/80 px-4 py-3 dark:bg-slate-800/70">
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Based in
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {portfolio?.location || 'San Francisco, CA'}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    Active
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-5 text-center transition hover:-translate-y-1"
            >
              <div className="font-display text-3xl font-extrabold gradient-text">
                <AnimatedCounter target={stat.value} />
              </div>
              <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
