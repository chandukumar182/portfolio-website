import { useState } from 'react';
import { ArrowDownRight, Download, Terminal } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolio';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  const handleExploreProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="top" className="relative pt-12 pb-16 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium tracking-wide text-[#F2B705]">
                {PROFILE.title}
                <span aria-hidden="true" className="mx-2 text-zinc-600">
                  ·
                </span>
                <span className="text-zinc-400">{PROFILE.institution}</span>
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.65rem,5vw,4.25rem)] font-bold leading-[1.04] tracking-tight text-[#F4F4F6]">
                {PROFILE.name}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {PROFILE.intro}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                onClick={handleExploreProjects}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F2B705] px-6 py-3 text-sm font-semibold text-[#070709] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#f7c839] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070709]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeFile}
                download={PROFILE.resumeFile}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-800 bg-[#101114] px-5 py-3 text-sm font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-all duration-200 hover:border-zinc-600 hover:text-white hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070709]"
              >
                <Download className="h-4 w-4 text-[#F2B705]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#101114]">
              {!imgError ? (
                <img
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full aspect-[4/3] lg:aspect-auto object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#101114] via-[#14161B] to-[#0B0C0E] p-8 text-center">
                  <Terminal className="h-9 w-9 text-[#F2B705]" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-zinc-200">
                    {PROFILE.name}
                  </p>
                  <p className="text-sm text-zinc-400">
                    {PROFILE.title} · Python &amp; Web Technologies
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/45 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 divide-y divide-zinc-800/80 border-y border-zinc-800/80 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-3xl font-semibold tracking-tight text-[#F4F4F6] tabular-nums">
                  {metric.value}
                </span>
                <span className="text-sm font-medium text-[#F2B705]">{metric.label}</span>
              </div>
              <p className="mt-1.5 text-sm text-zinc-400">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
