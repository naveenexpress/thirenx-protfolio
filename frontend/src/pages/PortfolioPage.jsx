import { AlertTriangle, RefreshCw } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import SkillsSection from '../components/SkillsSection';
import ProjectsSection from '../components/ProjectsSection';
import EducationSection from '../components/EducationSection';
import CertificationsSection from '../components/CertificationsSection';
import ExperienceSection from '../components/ExperienceSection';
import ContactSection from '../components/ContactSection';
import { usePortfolio } from '../hooks/usePortfolio';

export default function PortfolioPage() {
  const {
    portfolio,
    projects,
    skills,
    education,
    certifications,
    experiences,
    loading,
    error,
    refetch,
  } = usePortfolio();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#020617]">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-8">
            <div className="h-10 w-56 rounded-xl bg-slate-200 dark:bg-slate-800/80" />
            <div className="h-16 max-w-2xl rounded-2xl bg-slate-200 dark:bg-slate-800/80" />
            <div className="h-24 max-w-xl rounded-2xl bg-slate-200 dark:bg-slate-900/80" />
            <div className="grid gap-6 md:grid-cols-3">
              <div className="h-56 rounded-2xl bg-slate-200 dark:bg-slate-900/80" />
              <div className="h-56 rounded-2xl bg-slate-200 dark:bg-slate-900/80" />
              <div className="h-56 rounded-2xl bg-slate-200 dark:bg-slate-900/80" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-[#020617]">
        <Navbar />
        <main className="flex flex-1 items-center justify-center px-4 pt-20">
          <div className="glass-card max-w-md rounded-3xl p-8 text-center">
            <AlertTriangle className="mx-auto h-10 w-10 text-amber-400" />
            <h1 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
              Unable to Load Portfolio
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{error}</p>
            <button type="button" onClick={refetch} className="btn-primary mt-6">
              <RefreshCw className="h-4 w-4" />
              Retry Connection
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#020617] dark:text-slate-100">
      <Navbar brandName={portfolio?.fullName || 'Portfolio'} />
      <main>
        <HeroSection portfolio={portfolio} />
        <AboutSection portfolio={portfolio} education={education} />
        <SkillsSection skills={skills} />
        <ProjectsSection projects={projects} />
        <EducationSection education={education} />
        <CertificationsSection certifications={certifications} />
        <ExperienceSection experiences={experiences} />
        <ContactSection portfolio={portfolio} />
      </main>
      <Footer portfolio={portfolio} />
    </div>
  );
}
