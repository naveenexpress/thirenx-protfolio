import { Link } from 'react-router-dom';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer({ portfolio }) {
  const socials = portfolio?.socials || {};
  return (
    <footer className="border-t border-slate-800/80 bg-[#040711]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-white">{portfolio?.fullName || 'Portfolio'}</p>
          <p className="mt-1 text-xs text-slate-400">Built with React, Tailwind CSS, Express &amp; MongoDB.</p>
        </div>

        <div className="flex items-center gap-3">
          {socials.github && (
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-xl border border-slate-800 bg-slate-900/70 p-2.5 text-slate-400 hover:border-blue-500/40 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          {socials.linkedin && (
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-xl border border-slate-800 bg-slate-900/70 p-2.5 text-slate-400 hover:border-blue-500/40 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          {portfolio?.email && (
            <a
              href={`mailto:${portfolio.email}`}
              aria-label="Email"
              className="rounded-xl border border-slate-800 bg-slate-900/70 p-2.5 text-slate-400 hover:border-blue-500/40 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
          <Link
            to="/admin"
            className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-400 hover:border-blue-500/40 hover:text-white"
          >
            Admin
          </Link>
          <a
            href="#home"
            aria-label="Back to top"
            className="rounded-xl border border-slate-800 bg-slate-900/70 p-2.5 text-slate-400 hover:border-blue-500/40 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
