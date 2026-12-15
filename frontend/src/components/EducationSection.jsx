import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';

export default function EducationSection({ education = [] }) {
  return (
    <section id="education" className="section-padding">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <GraduationCap className="h-3.5 w-3.5" />
            Education
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Academic Timeline
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
            Strong computer science fundamentals paired with practical research and leadership.
          </p>
        </motion.div>

        <div className="relative mt-12 space-y-8 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-cyan-400 before:to-indigo-600 md:before:left-8">
          {education.map((edu, idx) => (
            <motion.div
              key={edu._id || `${edu.institution}-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative pl-14 md:pl-20"
            >
              <div className="absolute left-2.5 top-6 flex h-5 w-5 items-center justify-center rounded-full border-4 border-white bg-cyan-500 shadow dark:border-slate-950 md:left-[22px]" />

              <div className="glass-card rounded-3xl p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                      {edu.department}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 text-xs text-slate-500 dark:text-slate-400 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-indigo-500" />
                      {edu.startYear} – {edu.endYear}
                    </span>
                    {edu.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {edu.location}
                      </span>
                    )}
                  </div>
                </div>

                {edu.grade && (
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <Award className="h-3.5 w-3.5" />
                    {edu.grade}
                  </div>
                )}

                {edu.description && (
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {edu.description}
                  </p>
                )}

                {edu.highlights?.length > 0 && (
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
                    {edu.highlights.map((h, hIdx) => (
                      <li key={hIdx}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
