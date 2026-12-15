import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Award,
  Briefcase,
  Cpu,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  Menu,
  Moon,
  Settings,
  Sun,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  adminApi,
  certificationsApi,
  contactApi,
  educationApi,
  experienceApi,
  portfolioApi,
  projectsApi,
  skillsApi,
} from '../services/api';
import ResourceCrudTab from '../components/admin/ResourceCrudTab';
import MessagesTab from '../components/admin/MessagesTab';
import PortfolioSettingsTab from '../components/admin/PortfolioSettingsTab';

const SKILL_CATEGORIES = [
  'Programming Languages',
  'Frontend Development',
  'Backend Development',
  'Database Management',
  'Tools and Technologies',
];

const PROJECT_FIELDS = [
  { name: 'title', label: 'Project Title', required: true, placeholder: 'CloudPulse SaaS' },
  {
    name: 'category',
    label: 'Category',
    type: 'select',
    required: true,
    defaultValue: 'Full-Stack',
    options: ['Full-Stack', 'Frontend', 'Backend', 'DevOps', 'Mobile', 'AI/ML'],
  },
  {
    name: 'description',
    label: 'Description',
    type: 'textarea',
    required: true,
    rows: 3,
    placeholder: 'Describe what this project solves and its key features...',
  },
  {
    name: 'technologies',
    label: 'Technologies (comma-separated)',
    type: 'tags',
    required: true,
    placeholder: 'React, Node.js, MongoDB, Tailwind CSS',
  },
  {
    name: 'imageUrl',
    label: 'Screenshot URL / Path',
    placeholder: '/images/project-cloudpulse.svg',
  },
  {
    name: 'githubUrl',
    label: 'GitHub Repository URL',
    placeholder: 'https://github.com/username/repo',
  },
  {
    name: 'liveUrl',
    label: 'Live Demo URL',
    placeholder: 'https://demo.vercel.app',
  },
  { name: 'featured', label: 'Mark as Featured Project', type: 'checkbox', defaultValue: false },
  { name: 'order', label: 'Display Order', type: 'number', defaultValue: 0 },
];

const SKILL_FIELDS = [
  { name: 'name', label: 'Skill Name', required: true, placeholder: 'React.js' },
  {
    name: 'category',
    label: 'Category',
    type: 'select',
    required: true,
    defaultValue: SKILL_CATEGORIES[1],
    options: SKILL_CATEGORIES,
  },
  {
    name: 'proficiency',
    label: 'Proficiency (1-100%)',
    type: 'number',
    required: true,
    min: 1,
    max: 100,
    defaultValue: 85,
  },
  { name: 'order', label: 'Display Order', type: 'number', defaultValue: 0 },
];

const EDUCATION_FIELDS = [
  { name: 'institution', label: 'College / Institution', required: true },
  { name: 'degree', label: 'Degree', required: true },
  { name: 'department', label: 'Department / Field', required: true },
  { name: 'startYear', label: 'Start Year', required: true, placeholder: '2020' },
  { name: 'endYear', label: 'End Year', required: true, placeholder: '2024' },
  { name: 'grade', label: 'Grade / CGPA', placeholder: '8.9 / 10.0 CGPA' },
  { name: 'location', label: 'Location', placeholder: 'San Jose, CA' },
  { name: 'description', label: 'Description', type: 'textarea', rows: 3 },
  {
    name: 'highlights',
    label: 'Highlights (one per line)',
    type: 'lines',
    rows: 3,
  },
  { name: 'order', label: 'Display Order', type: 'number', defaultValue: 0 },
];

const CERTIFICATION_FIELDS = [
  { name: 'title', label: 'Certification Title', required: true },
  { name: 'organization', label: 'Issuing Organization', required: true },
  { name: 'issueDate', label: 'Completion Date', required: true, placeholder: 'November 2024' },
  { name: 'credentialId', label: 'Credential ID' },
  { name: 'credentialUrl', label: 'Verification URL' },
  {
    name: 'certificateImage',
    label: 'Certificate Image URL / Path',
    placeholder: '/images/cert-mongodb.svg',
  },
  {
    name: 'description',
    label: 'Achievement Description',
    type: 'textarea',
    required: true,
    rows: 3,
  },
  { name: 'skills', label: 'Skills (comma-separated)', type: 'tags' },
  { name: 'order', label: 'Display Order', type: 'number', defaultValue: 0 },
];

const EXPERIENCE_FIELDS = [
  { name: 'role', label: 'Role / Position', required: true },
  { name: 'company', label: 'Company / Organization', required: true },
  {
    name: 'employmentType',
    label: 'Employment Type',
    type: 'select',
    defaultValue: 'Full-Time',
    options: ['Full-Time', 'Internship', 'Part-Time', 'Freelance', 'Contract'],
  },
  { name: 'location', label: 'Location' },
  { name: 'startDate', label: 'Start Date', required: true, placeholder: 'June 2024' },
  { name: 'endDate', label: 'End Date', placeholder: 'Present' },
  { name: 'current', label: 'Currently Working Here', type: 'checkbox', defaultValue: false },
  { name: 'description', label: 'Role Summary', type: 'textarea', rows: 2 },
  {
    name: 'responsibilities',
    label: 'Key Responsibilities (one per line)',
    type: 'lines',
    rows: 4,
  },
  { name: 'technologies', label: 'Technologies Used (comma-separated)', type: 'tags' },
  { name: 'order', label: 'Display Order', type: 'number', defaultValue: 0 },
];

export default function AdminDashboardPage() {
  const { admin, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState(null);
  const [portfolio, setPortfolio] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [education, setEducation] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [messages, setMessages] = useState([]);

  const loadAllAdminData = useCallback(async () => {
    try {
      const [
        statsRes,
        portfolioRes,
        projectsRes,
        skillsRes,
        educationRes,
        certsRes,
        expRes,
        msgRes,
      ] = await Promise.all([
        adminApi.getStats(),
        portfolioApi.get(),
        projectsApi.getAll(),
        skillsApi.getAll(),
        educationApi.getAll(),
        certificationsApi.getAll(),
        experienceApi.getAll(),
        contactApi.getAll(),
      ]);

      setStats(statsRes);
      setPortfolio(portfolioRes);
      setProjects(projectsRes || []);
      setSkills(skillsRes || []);
      setEducation(educationRes || []);
      setCertifications(certsRes || []);
      setExperiences(expRes || []);
      setMessages(msgRes || []);
    } catch (err) {
      toast.error(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllAdminData();
  }, [loadAllAdminData]);

  const handleLogout = () => {
    logout();
    toast.success('Signed out');
    navigate('/admin/login');
  };

  const unreadCount = stats?.counts?.unreadMessages ?? 0;

  const NAV_ITEMS = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderKanban, count: projects.length },
    { id: 'skills', label: 'Skills', icon: Cpu, count: skills.length },
    { id: 'experience', label: 'Experience', icon: Briefcase, count: experiences.length },
    { id: 'education', label: 'Education', icon: GraduationCap, count: education.length },
    { id: 'certifications', label: 'Certifications', icon: Award, count: certifications.length },
    { id: 'messages', label: 'Messages', icon: Mail, count: unreadCount, highlight: unreadCount > 0 },
    { id: 'portfolio', label: 'Portfolio Info', icon: Settings },
  ];

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      );
    }

    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Dashboard Overview
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Real-time summary of your portfolio content and visitor inquiries.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
              {[
                { label: 'Total Projects', value: projects.length, tab: 'projects', color: 'text-indigo-500' },
                { label: 'Technical Skills', value: skills.length, tab: 'skills', color: 'text-cyan-500' },
                { label: 'Work Experiences', value: experiences.length, tab: 'experience', color: 'text-violet-500' },
                { label: 'Education Entries', value: education.length, tab: 'education', color: 'text-emerald-500' },
                { label: 'Certifications', value: certifications.length, tab: 'certifications', color: 'text-amber-500' },
                { label: 'Unread Messages', value: unreadCount, tab: 'messages', color: 'text-rose-500' },
              ].map((card) => (
                <button
                  key={card.label}
                  type="button"
                  onClick={() => setActiveTab(card.tab)}
                  className="glass-card rounded-2xl p-5 text-left transition hover:-translate-y-0.5 hover:border-indigo-400"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {card.label}
                  </p>
                  <p className={`mt-2 font-display text-3xl font-extrabold ${card.color}`}>
                    {card.value}
                  </p>
                </button>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Recent Messages
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('messages')}
                    className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    View all
                  </button>
                </div>
                <div className="mt-4 space-y-3">
                  {messages.slice(0, 4).map((msg) => (
                    <div
                      key={msg._id}
                      className="rounded-xl border border-slate-200/80 bg-white/60 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">
                          {msg.name}
                        </span>
                        <span className="rounded-full bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-indigo-600 dark:text-indigo-300">
                          {msg.status}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-xs text-slate-600 dark:text-slate-400">
                        {msg.subject}
                      </p>
                    </div>
                  ))}
                  {messages.length === 0 && (
                    <p className="text-sm text-slate-500">No contact messages yet.</p>
                  )}
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Recent Projects
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('projects')}
                    className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    Manage projects
                  </button>
                </div>
                <div className="mt-4 space-y-3">
                  {projects.slice(0, 4).map((proj) => (
                    <div
                      key={proj._id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white/60 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                          {proj.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {proj.category}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-lg bg-slate-200/70 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                        {(proj.technologies || []).length} techs
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'projects':
        return (
          <ResourceCrudTab
            title="Projects"
            subtitle="Add, edit, or delete portfolio projects."
            singularName="Project"
            items={projects}
            fields={PROJECT_FIELDS}
            api={projectsApi}
            onRefresh={loadAllAdminData}
            renderItem={(p) => (
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {p.category}
                  </span>
                  {p.featured && (
                    <span className="rounded-lg bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
                      Featured
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {p.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
                  {p.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(p.technologies || []).map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          />
        );

      case 'skills':
        return (
          <ResourceCrudTab
            title="Technical Skills"
            subtitle="Manage technical skills and proficiency percentages."
            singularName="Skill"
            items={skills}
            fields={SKILL_FIELDS}
            api={skillsApi}
            onRefresh={loadAllAdminData}
            renderItem={(s) => (
              <div>
                <span className="rounded-lg bg-cyan-500/10 px-2.5 py-0.5 text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                  {s.category}
                </span>
                <div className="mt-2 flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {s.name}
                  </h3>
                  <span className="font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
                    {s.proficiency}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                    style={{ width: `${s.proficiency}%` }}
                  />
                </div>
              </div>
            )}
          />
        );

      case 'experience':
        return (
          <ResourceCrudTab
            title="Work Experience"
            subtitle="Manage internships and full-time roles."
            singularName="Experience"
            items={experiences}
            fields={EXPERIENCE_FIELDS}
            api={experienceApi}
            onRefresh={loadAllAdminData}
            renderItem={(e) => (
              <div>
                <span className="rounded-lg bg-violet-500/10 px-2.5 py-0.5 text-xs font-semibold text-violet-600 dark:text-violet-400">
                  {e.employmentType}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {e.role}
                </h3>
                <p className="text-sm font-semibold text-indigo-600 dark:text-cyan-400">
                  {e.company}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {e.startDate} – {e.current ? 'Present' : e.endDate}
                </p>
              </div>
            )}
          />
        );

      case 'education':
        return (
          <ResourceCrudTab
            title="Education"
            subtitle="Manage degrees, institutions, and academic details."
            singularName="Education"
            items={education}
            fields={EDUCATION_FIELDS}
            api={educationApi}
            onRefresh={loadAllAdminData}
            renderItem={(ed) => (
              <div>
                <span className="rounded-lg bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {ed.startYear} – {ed.endYear}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {ed.degree}
                </h3>
                <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                  {ed.department}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {ed.institution}
                </p>
              </div>
            )}
          />
        );

      case 'certifications':
        return (
          <ResourceCrudTab
            title="Certifications & Achievements"
            subtitle="Manage verified certifications, awards, and credentials."
            singularName="Certification"
            items={certifications}
            fields={CERTIFICATION_FIELDS}
            api={certificationsApi}
            onRefresh={loadAllAdminData}
            renderItem={(c) => (
              <div>
                <span className="rounded-lg bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
                  {c.issueDate}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {c.title}
                </h3>
                <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                  {c.organization}
                </p>
                <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
                  {c.description}
                </p>
              </div>
            )}
          />
        );

      case 'messages':
        return <MessagesTab messages={messages} onRefresh={loadAllAdminData} />;

      case 'portfolio':
        return <PortfolioSettingsTab portfolio={portfolio} onRefresh={loadAllAdminData} />;

      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-200 dark:border-slate-800 dark:bg-slate-900 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-sm font-bold text-white">
              AP
            </div>
            <div>
              <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Admin Console
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {admin?.email || 'Administrator'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-slate-400 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {NAV_ITEMS.map(({ id, label, icon: Icon, count, highlight }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setActiveTab(id);
                setSidebarOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                activeTab === id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="h-4 w-4" />
                {label}
              </span>
              {typeof count === 'number' && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    activeTab === id
                      ? 'bg-white/20 text-white'
                      : highlight
                      ? 'bg-rose-500 text-white'
                      : 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="border-t border-slate-200 p-3 dark:border-slate-800">
          <Link
            to="/"
            className="mb-2 flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ExternalLink className="h-4 w-4" />
            View Public Site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-rose-600 transition hover:bg-rose-500/10 dark:text-rose-400"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/85 px-4 py-3.5 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/85 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-slate-200 p-2 text-slate-600 dark:border-slate-800 dark:text-slate-300 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Welcome, {admin?.name || 'Admin'}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{renderContent()}</main>
      </div>
    </div>
  );
}
