import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Loader2, Save } from 'lucide-react';
import { portfolioApi } from '../../services/api';

export default function PortfolioSettingsTab({ portfolio, onRefresh }) {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (portfolio) {
      setForm({
        fullName: portfolio.fullName || '',
        title: portfolio.title || '',
        typingTitles: (portfolio.typingTitles || []).join(', '),
        tagline: portfolio.tagline || '',
        shortBio: portfolio.shortBio || '',
        aboutBio: portfolio.aboutBio || '',
        careerObjective: portfolio.careerObjective || '',
        interests: (portfolio.interests || []).join(', '),
        email: portfolio.email || '',
        phone: portfolio.phone || '',
        location: portfolio.location || '',
        availabilityText: portfolio.availabilityText || '',
        profileImage: portfolio.profileImage || '',
        resumeUrl: portfolio.resumeUrl || '',
        yearsExperience: portfolio.stats?.yearsExperience ?? 3,
        projectsCompleted: portfolio.stats?.projectsCompleted ?? 24,
        certificationsCount: portfolio.stats?.certificationsCount ?? 6,
        technologiesMastered: portfolio.stats?.technologiesMastered ?? 18,
        github: portfolio.socials?.github || '',
        linkedin: portfolio.socials?.linkedin || '',
        twitter: portfolio.socials?.twitter || '',
        website: portfolio.socials?.website || '',
      });
    }
  }, [portfolio]);

  if (!form) return null;

  const setField = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await portfolioApi.update({
        fullName: form.fullName.trim(),
        title: form.title.trim(),
        typingTitles: form.typingTitles
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        tagline: form.tagline.trim(),
        shortBio: form.shortBio.trim(),
        aboutBio: form.aboutBio.trim(),
        careerObjective: form.careerObjective.trim(),
        interests: form.interests
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        email: form.email.trim(),
        phone: form.phone.trim(),
        location: form.location.trim(),
        availabilityText: form.availabilityText.trim(),
        profileImage: form.profileImage.trim(),
        resumeUrl: form.resumeUrl.trim(),
        stats: {
          yearsExperience: Number(form.yearsExperience) || 0,
          projectsCompleted: Number(form.projectsCompleted) || 0,
          certificationsCount: Number(form.certificationsCount) || 0,
          technologiesMastered: Number(form.technologiesMastered) || 0,
        },
        socials: {
          github: form.github.trim(),
          linkedin: form.linkedin.trim(),
          twitter: form.twitter.trim(),
          website: form.website.trim(),
        },
      });
      toast.success('Portfolio information saved');
      await onRefresh();
    } catch (err) {
      toast.error(err.message || 'Failed to update portfolio');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Portfolio Information
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Update hero profile, biography, career objective, stats, and social links.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 hover:bg-indigo-500 disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Changes
        </button>
      </div>

      <div className="glass-card grid gap-5 rounded-2xl p-6 md:grid-cols-2">
        {[
          { key: 'fullName', label: 'Full Name', required: true },
          { key: 'title', label: 'Professional Title', required: true },
          { key: 'email', label: 'Contact Email', required: true },
          { key: 'phone', label: 'Phone Number' },
          { key: 'location', label: 'Location' },
          { key: 'availabilityText', label: 'Availability Badge Text' },
          { key: 'profileImage', label: 'Profile Image URL / Path' },
          { key: 'resumeUrl', label: 'Resume PDF URL / Path' },
        ].map((f) => (
          <div key={f.key}>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {f.label}
            </label>
            <input
              type="text"
              required={f.required}
              value={form[f.key]}
              onChange={(e) => setField(f.key, e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
            />
          </div>
        ))}

        <div className="md:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Typing Animation Titles (comma-separated)
          </label>
          <input
            type="text"
            value={form.typingTitles}
            onChange={(e) => setField('typingTitles', e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Short Hero Introduction
          </label>
          <textarea
            rows={2}
            value={form.shortBio}
            onChange={(e) => setField('shortBio', e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            About Me Biography
          </label>
          <textarea
            rows={4}
            value={form.aboutBio}
            onChange={(e) => setField('aboutBio', e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Career Objective
          </label>
          <textarea
            rows={2}
            value={form.careerObjective}
            onChange={(e) => setField('careerObjective', e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Personal Interests (comma-separated)
          </label>
          <input
            type="text"
            value={form.interests}
            onChange={(e) => setField('interests', e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
          />
        </div>

        {[
          { key: 'yearsExperience', label: 'Years Experience' },
          { key: 'projectsCompleted', label: 'Projects Completed' },
          { key: 'certificationsCount', label: 'Certifications Count' },
          { key: 'technologiesMastered', label: 'Technologies Count' },
        ].map((stat) => (
          <div key={stat.key}>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {stat.label}
            </label>
            <input
              type="number"
              min={0}
              value={form[stat.key]}
              onChange={(e) => setField(stat.key, e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
            />
          </div>
        ))}

        {[
          { key: 'github', label: 'GitHub URL' },
          { key: 'linkedin', label: 'LinkedIn URL' },
          { key: 'twitter', label: 'Twitter / X URL' },
          { key: 'website', label: 'Personal Website URL' },
        ].map((soc) => (
          <div key={soc.key}>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {soc.label}
            </label>
            <input
              type="text"
              value={form[soc.key]}
              onChange={(e) => setField(soc.key, e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
            />
          </div>
        ))}
      </div>
    </form>
  );
}
