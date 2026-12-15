import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, Eye, Trophy, X } from 'lucide-react';

export default function CertificationsSection({ certifications = [] }) {
  const [previewCert, setPreviewCert] = useState(null);

  return (
    <section
      id="certifications"
      className="section-padding bg-slate-100/70 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <Trophy className="h-3.5 w-3.5" />
            Certifications &amp; Achievements
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Verified Credentials &amp; Honors
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
            Industry certifications and hackathon recognitions validating cloud, database, and UI engineering skills.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {certifications.map((cert, idx) => (
            <motion.article
              key={cert._id || cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="glass-card group flex flex-col overflow-hidden rounded-3xl sm:flex-row"
            >
              {/* Certificate Preview Thumbnail */}
              <div className="relative flex w-full shrink-0 items-center justify-center overflow-hidden bg-slate-100 p-2 dark:bg-slate-900 sm:w-56">
                <img
                  src={cert.certificateImage || '/images/cert-mongodb.svg'}
                  alt={cert.title}
                  className="h-44 w-full rounded-xl object-contain transition duration-500 group-hover:scale-105 sm:h-48"
                />
                <button
                  type="button"
                  onClick={() => setPreviewCert(cert)}
                  className="absolute inset-0 flex items-center justify-center bg-slate-950/50 opacity-0 transition group-hover:opacity-100"
                  aria-label={`Preview ${cert.title}`}
                >
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-900 shadow">
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </span>
                </button>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                      <Award className="h-4 w-4" />
                      {cert.organization}
                    </p>
                  </div>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {cert.issueDate}
                  </span>
                  {cert.credentialId && (
                    <span className="font-mono text-[11px]">ID: {cert.credentialId}</span>
                  )}
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {cert.description}
                </p>

                {cert.skills?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-4 flex items-center gap-4 border-t border-slate-200/80 pt-3 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Certificate
                  </button>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-cyan-400"
                    >
                      Verify
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-white hover:bg-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={previewCert.certificateImage || '/images/cert-mongodb.svg'}
                alt={previewCert.title}
                className="max-h-[75vh] w-full rounded-2xl bg-white object-contain"
              />
              <div className="mt-4 px-2 pb-1 text-white">
                <h4 className="font-display text-lg font-bold">{previewCert.title}</h4>
                <p className="text-sm text-slate-400">
                  {previewCert.organization} • {previewCert.issueDate}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
