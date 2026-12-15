import { useEffect } from 'react';
import { Award, ExternalLink, X } from 'lucide-react';

export default function CertificateModal({ certification, onClose }) {
  useEffect(() => {
    if (!certification) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [certification, onClose]);

  if (!certification) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0b1228] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close certificate preview"
          className="absolute right-4 top-4 rounded-xl border border-slate-700/80 bg-slate-900/80 p-2 text-slate-300 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5 text-blue-400">
          <Award className="h-5 w-5" />
          <span className="font-mono text-xs uppercase tracking-wider">{certification.organization}</span>
        </div>

        <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">{certification.title}</h3>
        <p className="mt-1 text-sm text-slate-400">
          Issued {certification.issueDate}
          {certification.credentialId ? ` • ID: ${certification.credentialId}` : ''}
        </p>

        {certification.description && (
          <p className="mt-4 text-sm leading-relaxed text-slate-300">{certification.description}</p>
        )}

        {certification.certificateImage && (
          <div className="mt-6 overflow-hidden rounded-xl border border-slate-800 bg-[#070d1f] p-2">
            <img
              src={certification.certificateImage}
              alt={certification.title}
              className="max-h-72 w-full object-contain"
            />
          </div>
        )}

        {certification.credentialUrl && (
          <div className="mt-6 flex justify-end border-t border-slate-800 pt-5">
            <a href={certification.credentialUrl} target="_blank" rel="noreferrer" className="btn-primary">
              <ExternalLink className="h-4 w-4" />
              Verify Credential
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
