import { EDUCATION, PROFILE } from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-24 border-b border-zinc-800/80">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#F2B705]">01. About</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
              Focused on clarity and practical code.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <p className="max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {PROFILE.aboutExtended}
            </p>

            <div className="mt-10 grid grid-cols-1 divide-y divide-zinc-800/80 border-t border-zinc-800/80 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="py-5 sm:pr-6">
                <p className="text-xs font-medium text-zinc-400">University</p>
                <p className="mt-1.5 text-base font-semibold text-[#F4F4F6]">
                  REVA University
                </p>
              </div>
              <div className="py-5 sm:px-6">
                <p className="text-xs font-medium text-zinc-400">Specialization</p>
                <p className="mt-1.5 text-base font-semibold text-[#F4F4F6]">
                  AI &amp; Machine Learning
                </p>
              </div>
              <div className="py-5 sm:pl-6">
                <p className="text-xs font-medium text-zinc-400">Primary Stack</p>
                <p className="mt-1.5 text-base font-semibold text-[#F4F4F6]">
                  Python, HTML &amp; CSS
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="py-20 lg:py-24 border-b border-zinc-800/80">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#F2B705]">02. Education</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
            Academic Background
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Consistent academic performance across undergraduate engineering and secondary schooling.
          </p>
        </div>

        <div className="mt-12 divide-y divide-zinc-800/80 border-y border-zinc-800/80">
          {EDUCATION.map((item, idx) => (
            <article
              key={item.id}
              className="group grid grid-cols-1 gap-4 py-7 px-4 -mx-4 rounded-xl transition-colors duration-200 hover:bg-[#101114] md:grid-cols-12 md:items-center md:gap-8"
            >
              <div className="md:col-span-7">
                <div className="flex items-center gap-3 text-xs text-zinc-400">
                  <span className="font-mono tabular-nums text-[#F2B705]">
                    0{idx + 1}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.institution}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#F4F4F6] transition-colors duration-200 group-hover:text-white">
                  {item.degree}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">
                  {item.summary}
                </p>
              </div>

              <div className="flex items-baseline justify-between border-t border-zinc-800/60 pt-4 md:col-span-5 md:justify-end md:gap-4 md:border-t-0 md:pt-0">
                <span className="text-sm font-medium text-zinc-400">
                  {item.metricLabel}
                </span>
                <span className="font-mono text-2xl font-semibold tracking-tight text-[#F4F4F6] tabular-nums sm:text-3xl">
                  {item.metricValue}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
