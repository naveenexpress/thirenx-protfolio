import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2, Cpu, Database, Layout, Server, Sparkles, Wrench } from 'lucide-react';

const CATEGORY_META = {
  'Programming Languages': { icon: Code2, color: 'from-amber-500 to-orange-500' },
  Programming: { icon: Code2, color: 'from-amber-500 to-orange-500' },
  'Frontend Development': { icon: Layout, color: 'from-indigo-500 to-cyan-500' },
  'Web Development': { icon: Layout, color: 'from-indigo-500 to-cyan-500' },
  'Backend Development': { icon: Server, color: 'from-emerald-500 to-teal-500' },
  'Database Management': { icon: Database, color: 'from-violet-500 to-fuchsia-500' },
  'AI & Machine Learning': { icon: Brain, color: 'from-violet-500 to-cyan-500' },
  'Tools and Technologies': { icon: Wrench, color: 'from-rose-500 to-pink-500' },
  Tools: { icon: Wrench, color: 'from-rose-500 to-pink-500' },
  'Core Strengths': { icon: Sparkles, color: 'from-emerald-500 to-teal-500' },
};

export default function SkillsSection({ skills = [] }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = new Set(skills.map((s) => s.category).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, [skills]);

  const groupedSkills = useMemo(() => {
    const groups = {};
    for (const skill of skills) {
      if (activeCategory !== 'All' && skill.category !== activeCategory) continue;
      if (!groups[skill.category]) groups[skill.category] = [];
      groups[skill.category].push(skill);
    }
    return groups;
  }, [skills, activeCategory]);

  return (
    <section
      id="skills"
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
            <Cpu className="h-3.5 w-3.5" />
            Technical Skills
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Core Engineering Stack
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
            Production-tested proficiency across languages, frameworks, databases, and DevOps tooling.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                activeCategory === category
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Category Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(groupedSkills).map(([category, items], idx) => {
            const meta = CATEGORY_META[category] || {
              icon: Cpu,
              color: 'from-indigo-500 to-cyan-500',
            };
            const Icon = meta.icon;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card rounded-3xl p-6"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${meta.color} text-white shadow-md`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {category}
                  </h3>
                </div>

                <div className="mt-6 space-y-4">
                  {items.map((skill) => (
                    <div key={skill._id || skill.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-cyan-400">
                          {skill.proficiency}%
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.proficiency}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          className={`h-full rounded-full bg-gradient-to-r ${meta.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
