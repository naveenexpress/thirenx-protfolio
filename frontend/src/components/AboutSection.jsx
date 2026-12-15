import { motion } from 'framer-motion';
import { Compass, GraduationCap, Heart, MapPin, Target, User } from 'lucide-react';

export default function AboutSection({ portfolio, education = [] }) {
  const latestEdu = education[0];

  return (
    <section id="about" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <User className="h-3.5 w-3.5" />
            About Me
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Engineering with Purpose &amp; Craft
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
            {portfolio?.tagline || 'Turning complex technical problems into clean, intuitive user experiences.'}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Background & Bio */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-white">
              <Compass className="h-5 w-5 text-indigo-500" />
              Professional Background
            </h3>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {(portfolio?.aboutBio || '')
                .split('\n')
                .filter(Boolean)
                .map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
            </div>

            {portfolio?.careerObjective && (
              <div className="mt-6 rounded-2xl border border-indigo-200/80 bg-indigo-50/70 p-5 dark:border-indigo-500/20 dark:bg-indigo-500/10">
                <h4 className="flex items-center gap-2 text-sm font-bold text-indigo-700 dark:text-indigo-300">
                  <Target className="h-4 w-4" />
                  Career Objective
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {portfolio.careerObjective}
                </p>
              </div>
            )}
          </motion.div>

          {/* Education Summary & Interests */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            {latestEdu && (
              <div className="glass-card rounded-3xl p-6">
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  <GraduationCap className="h-5 w-5 text-cyan-500" />
                  Academic Foundation
                </h3>
                <p className="mt-3 font-semibold text-slate-900 dark:text-white">
                  {latestEdu.degree}
                </p>
                <p className="text-sm text-indigo-600 dark:text-indigo-400">
                  {latestEdu.department}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {latestEdu.institution} ({latestEdu.startYear} – {latestEdu.endYear})
                </p>
                {latestEdu.grade && (
                  <span className="mt-3 inline-block rounded-lg bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {latestEdu.grade}
                  </span>
                )}
              </div>
            )}

            <div className="glass-card rounded-3xl p-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                <Heart className="h-5 w-5 text-rose-500" />
                Personal Interests
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {(portfolio?.interests || []).map((interest) => (
                  <span
                    key={interest}
                    className="rounded-xl border border-slate-200 bg-slate-100/80 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>

              {portfolio?.location && (
                <div className="mt-5 flex items-center gap-2 border-t border-slate-200 pt-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
                  <MapPin className="h-4 w-4 text-indigo-500" />
                  <span>{portfolio.location}</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
