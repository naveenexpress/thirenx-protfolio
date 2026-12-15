import { useEffect } from 'react';
import { ExternalLink, Github, Star, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0b1228] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 rounded-xl border border-slate-700/80 bg-slate-900/80 p-2 text-slate-300 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {project.imageUrl && (
          <div className="mb-6 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
            <img src={project.imageUrl} alt={project.title} className="h-56 w-full object-cover sm:h-64" />
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
            {project.category}
          </span>
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-full border border-violet-500/30 bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-300">
              <Star className="h-3.5 w-3.5 fill-violet-400 text-violet-400" />
              Featured
            </span>
          )}
        </div>

        <h3 className="mt-4 text-2xl font-bold text-white sm:text-3xl">{project.title}</h3>
        <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-300 sm:text-base">
          {project.description}
        </p>

        <div className="mt-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Technologies</h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.technologies?.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-700/80 bg-slate-900/90 px-3 py-1 font-mono text-xs text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-800 pt-6">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary">
              <Github className="h-4 w-4" />
              GitHub Repository
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
