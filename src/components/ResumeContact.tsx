import { useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  Send,
  X,
} from 'lucide-react';
import { CONTACT_LINKS, EDUCATION, PROFILE, PROJECTS, SKILLS } from '../data/portfolio';

export function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewOpen]);

  return (
    <section id="resume" className="py-20 lg:py-24 border-b border-zinc-800/80">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-2xl border border-zinc-800/90 bg-[#101114] p-8 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#F2B705]">05. Resume</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
                Curriculum Vitae
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300">
                Download a single-page PDF overview of my academic credentials at REVA
                University, technical skills, and software projects.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-zinc-800/80 pt-6 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-zinc-400">Degree</p>
                  <p className="mt-1 text-sm font-semibold text-[#F4F4F6]">
                    B.Tech AIML · 8.6 CGPA
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Core Stack</p>
                  <p className="mt-1 text-sm font-semibold text-[#F4F4F6]">
                    Python, HTML, CSS, Git
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Document Format</p>
                  <p className="mt-1 font-mono text-sm font-medium text-[#F4F4F6]">
                    Chandu_S_Resume.pdf
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
              <a
                href={PROFILE.resumeFile}
                download={PROFILE.resumeFile}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#F2B705] px-6 py-3 text-sm font-semibold text-[#070709] whitespace-nowrap transition-all duration-200 hover:bg-[#f7c839] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] sm:w-auto lg:w-64"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg border border-zinc-800 bg-[#070709] px-6 py-3 text-sm font-medium text-zinc-200 whitespace-nowrap transition-all duration-200 hover:border-zinc-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] sm:w-auto lg:w-64"
              >
                <FileText className="h-4 w-4 text-[#F2B705]" aria-hidden="true" />
                <span>Preview Summary</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#101114] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800/80 pb-5">
              <div>
                <h3
                  id="resume-modal-title"
                  className="font-display text-2xl font-bold text-[#F4F4F6]"
                >
                  {PROFILE.name}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  {PROFILE.title} · {PROFILE.institution}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close resume preview"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-800 bg-[#070709] text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm">
              <div>
                <h4 className="text-xs font-semibold text-[#F2B705]">
                  Education
                </h4>
                <ul className="mt-2.5 space-y-2 text-zinc-300">
                  {EDUCATION.map((edu) => (
                    <li key={edu.id} className="flex items-baseline justify-between gap-4">
                      <span>
                        {edu.degree} — {edu.institution}
                      </span>
                      <span className="font-mono text-xs text-zinc-200 tabular-nums shrink-0">
                        {edu.metricLabel}: {edu.metricValue}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#F2B705]">
                  Technical Skills
                </h4>
                <p className="mt-2 text-zinc-300">
                  {SKILLS.map((s) => s.name).join(' · ')}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#F2B705]">
                  Projects
                </h4>
                <ul className="mt-2.5 space-y-3 text-zinc-300">
                  {PROJECTS.map((proj) => (
                    <li key={proj.id}>
                      <p className="font-semibold text-[#F4F4F6]">{proj.title}</p>
                      <p className="mt-0.5 text-zinc-400">{proj.summary}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-zinc-800/80 pt-5">
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-zinc-800 px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
              >
                Close
              </button>
              <a
                href={PROFILE.resumeFile}
                download={PROFILE.resumeFile}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#f7c839]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formFeedback, setFormFeedback] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleComposeMail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setFormFeedback('Please complete your name, email, and message.');
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${CONTACT_LINKS.email}?subject=${subject}&body=${body}`;
    setFormFeedback('Opening your default email client with your message.');
  };

  return (
    <section id="contact" className="py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#F2B705]">06. Contact</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
              Get in Touch
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Open to internships, collaborative Python or web projects, and learning
              opportunities in Artificial Intelligence and Machine Learning.
            </p>

            <div className="mt-8 divide-y divide-zinc-800/80 border-y border-zinc-800/80">
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400">Email</p>
                  <a
                    href={`mailto:${CONTACT_LINKS.email}`}
                    className="mt-0.5 block truncate text-sm font-medium text-[#F4F4F6] transition-colors hover:text-[#F2B705]"
                  >
                    {CONTACT_LINKS.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#101114] px-3 text-xs font-medium text-zinc-300 shrink-0 transition-colors hover:border-zinc-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#F2B705]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={CONTACT_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#F2B705]"
              >
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400">GitHub</p>
                  <p className="mt-0.5 truncate text-sm font-medium text-[#F4F4F6] group-hover:text-[#F2B705]">
                    {CONTACT_LINKS.githubHandle}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2B705]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={CONTACT_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#F2B705]"
              >
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400">LinkedIn</p>
                  <p className="mt-0.5 truncate text-sm font-medium text-[#F4F4F6] group-hover:text-[#F2B705]">
                    {CONTACT_LINKS.linkedinHandle}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2B705]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleComposeMail}
              className="rounded-2xl border border-zinc-800/90 bg-[#101114] p-6 sm:p-8"
            >
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#F2B705]" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-[#F4F4F6]">
                  Send a Message
                </h3>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-2 w-full min-h-[44px] rounded-lg border border-zinc-800 bg-[#070709] px-3.5 text-sm text-[#F4F4F6] placeholder:text-zinc-500 transition-colors focus:border-[#F2B705] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="mt-2 w-full min-h-[44px] rounded-lg border border-zinc-800 bg-[#070709] px-3.5 text-sm text-[#F4F4F6] placeholder:text-zinc-500 transition-colors focus:border-[#F2B705] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about a project, internship, or collaboration..."
                  className="mt-2 w-full rounded-lg border border-zinc-800 bg-[#070709] p-3.5 text-sm text-[#F4F4F6] placeholder:text-zinc-500 transition-colors focus:border-[#F2B705] focus:outline-none"
                />
              </div>

              {formFeedback && (
                <p className="mt-3 text-xs text-[#F2B705]">{formFeedback}</p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-zinc-400">
                  Composes a direct email to {CONTACT_LINKS.email}
                </span>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#070709] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#f7c839] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Compose Email</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-800/80 bg-[#070709] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
        <p className="text-sm text-zinc-400">
          &copy; {new Date().getFullYear()} {PROFILE.name}. Built with precision.
        </p>

        <div className="flex items-center gap-6 text-sm text-zinc-400">
          <a
            href={CONTACT_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F4F4F6]"
          >
            GitHub
          </a>
          <a
            href={CONTACT_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F4F4F6]"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
