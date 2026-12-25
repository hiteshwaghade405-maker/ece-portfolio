import { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { profile } from '../data/profile';
import { getActiveSocialLinks, socialLinks } from '../data/socialLinks';
import { usePageTitle } from '../hooks/usePageTitle';

export function ContactPage() {
  usePageTitle('Contact', 'Connect via email, professional platforms, or the validated contact form.');
  const activeSocials = getActiveSocialLinks();
  const isConfigured = profile.contactForm.provider === 'formspree' && profile.contactForm.formspreeEndpoint;

  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { name: '', email: '', subject: '', message: '' },
  });

  const onSubmit = async (data) => {
    if (!isConfigured) {
      setSubmitState({
        status: 'unconfigured',
        message:
          'This form is validated and frontend-ready, but no backend/email service is configured yet. Your message was NOT sent. Configure VITE_FORMSPREE_ENDPOINT in .env to enable live delivery, or copy your message below.',
      });
      return;
    }

    try {
      setSubmitState({ status: 'idle', message: '' });
      const res = await fetch(profile.contactForm.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error('Submission failed');

      setSubmitState({
        status: 'success',
        message: 'Thank you — your message was submitted successfully.',
      });
      reset();
    } catch {
      setSubmitState({
        status: 'error',
        message: 'Something went wrong while sending your message. Please try again later.',
      });
    }
  };

  const handleCopyDraft = async () => {
    const { name, email, subject, message } = getValues();
    const text = `From: ${name} (${email})\nSubject: ${subject}\n\n${message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in some contexts
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      <div>
        <span className="font-mono text-xs uppercase tracking-wider text-teal-700 dark:text-teal-400">
          Get in Touch
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900 dark:text-white">
          Contact &amp; Professional Profiles
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          Open to connecting with recruiters, engineers, professors, internship providers, and fellow students regarding technical learning, projects, and collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Validated Contact Form */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 sm:p-8 shadow-subtle space-y-6">
          {!isConfigured && (
            <div className="flex items-start gap-3 p-4 rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/70 dark:bg-amber-950/30 text-xs text-amber-900 dark:text-amber-200">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <strong>Frontend-Ready Mode:</strong> No backend email service is currently configured. Form validation works, and submitting honestly notifies visitors instead of pretending to send an email. Add <code className="font-mono">VITE_FORMSPREE_ENDPOINT</code> in a local <code className="font-mono">.env</code> file to activate live delivery.
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-navy-900 dark:text-slate-200 mb-1.5">
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  {...register('name', {
                    required: 'Please enter your name.',
                    minLength: { value: 2, message: 'Name must be at least 2 characters.' },
                  })}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-teal-600 dark:focus:border-teal-400"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-navy-900 dark:text-slate-200 mb-1.5">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  {...register('email', {
                    required: 'Please enter your email address.',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Please enter a valid email address.',
                    },
                  })}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-teal-600 dark:focus:border-teal-400"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-semibold text-navy-900 dark:text-slate-200 mb-1.5">
                Subject *
              </label>
              <input
                id="contact-subject"
                type="text"
                {...register('subject', {
                  required: 'Please add a subject.',
                  minLength: { value: 3, message: 'Subject should be at least 3 characters.' },
                })}
                placeholder="Internship inquiry, collaboration, feedback..."
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-teal-600 dark:focus:border-teal-400"
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.subject.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-navy-900 dark:text-slate-200 mb-1.5">
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                {...register('message', {
                  required: 'Please write a short message.',
                  minLength: { value: 12, message: 'Message must be at least 12 characters.' },
                })}
                placeholder="Write your message here..."
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-teal-600 dark:focus:border-teal-400 resize-y"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.message.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold hover:bg-navy-800 dark:hover:bg-teal-500 disabled:opacity-60 transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? 'Sending...' : isConfigured ? 'Send Message' : 'Validate Message'}</span>
            </button>
          </form>

          {submitState.status === 'success' && (
            <div className="flex items-start gap-2.5 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-800 dark:text-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{submitState.message}</span>
            </div>
          )}

          {submitState.status === 'error' && (
            <div className="flex items-start gap-2.5 p-4 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-sm text-red-800 dark:text-red-200">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{submitState.message}</span>
            </div>
          )}

          {submitState.status === 'unconfigured' && (
            <div className="space-y-3 p-4 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300">
              <p className="leading-relaxed">{submitState.message}</p>
              <button
                type="button"
                onClick={handleCopyDraft}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-navy-900 font-medium hover:border-teal-500"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copied ? 'Draft Copied!' : 'Copy Validated Draft'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Direct Contact + Profiles */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 shadow-subtle space-y-4">
            <h2 className="text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Direct Details
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
                <span className="text-slate-700 dark:text-slate-300">{profile.regionDetail}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-teal-600 shrink-0" />
                {profile.email ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-teal-700 dark:text-teal-400 hover:underline font-medium"
                  >
                    {profile.email}
                  </a>
                ) : (
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Add email in <code className="font-mono">src/data/profile.js</code>
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 shadow-subtle space-y-4">
            <h2 className="text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Social &amp; Technical Profiles
            </h2>

            {activeSocials.length > 0 ? (
              <div className="space-y-2.5">
                {activeSocials.map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start justify-between gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500 transition-colors group"
                  >
                    <div>
                      <div className="text-sm font-bold text-navy-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400">
                        {s.platform}
                      </div>
                      {s.handle && (
                        <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          {s.handle}
                        </div>
                      )}
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {s.description}
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  </a>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  No fabricated URLs are displayed. Enable platforms with your real profile URLs inside{' '}
                  <code className="font-mono text-teal-700 dark:text-teal-400">
                    src/data/socialLinks.js
                  </code>
                  :
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {socialLinks.map((s) => (
                    <span
                      key={s.id}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                    >
                      {s.platform}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
