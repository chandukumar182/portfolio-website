import { useState } from 'react';
import { SKILLS, type SkillCategory } from '../data/portfolio';

const FILTER_OPTIONS: { value: SkillCategory; label: string }[] = [
  { value: 'all', label: 'All Skills' },
  { value: 'languages', label: 'Languages & Web' },
  { value: 'tools', label: 'Version Control' },
];

export function SkillsSection() {
  const [filter, setFilter] = useState<SkillCategory>('all');

  const visibleSkills =
    filter === 'all' ? SKILLS : SKILLS.filter((skill) => skill.category === filter);

  return (
    <section id="skills" className="py-20 lg:py-24 border-b border-zinc-800/80">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#F2B705]">03. Technical Skills</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
              Tools &amp; Technologies
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Core languages and collaborative version-control tools used to build software projects.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter technical skills"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-zinc-800/90 bg-[#101114] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFilter(option.value)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                    active
                      ? 'bg-[#F2B705] text-[#070709] font-semibold'
                      : 'text-zinc-400 hover:text-[#F4F4F6]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill) => (
            <div
              key={skill.name}
              className="group flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#101114] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-700"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span className="font-mono tabular-nums text-[#F2B705]">
                    {skill.index}
                  </span>
                  <span>{skill.discipline}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F4F4F6] transition-colors duration-200 group-hover:text-[#F2B705]">
                  {skill.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {skill.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
