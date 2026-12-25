import { useMemo, useState } from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { certificateCategories, certificates } from '../data/certificates';
import { EmptyState } from '../components/ui/EmptyState';
import { usePageTitle } from '../hooks/usePageTitle';

const EXAMPLE_SNIPPET = `{
  id: 'cert-1',
  title: 'Verified Course or Workshop Title',
  issuer: 'Issuing Organisation',
  date: 'Month Year',
  category: 'Electronics',
  description: 'Summary of skills or coursework completed.',
  credentialUrl: 'https://verify.example.com/...',
  imageUrl: '/assets/certificates/cert-1.png'
}`;

export function CertificatesPage() {
  usePageTitle('Certificates', 'Gallery of verified technical, electronics, programming, and communication certificates.');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(
    () =>
      category === 'All'
        ? certificates
        : certificates.filter((c) => c.category === category),
    [category]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div>
        <span className="font-mono text-xs uppercase tracking-wider text-teal-700 dark:text-teal-400">
          Credentials
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900 dark:text-white">
          Certificates Gallery
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          Only verified certificates are displayed here. No placeholder awards or fabricated credentials are listed.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {certificateCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              category === cat
                ? 'bg-navy-900 text-white border-navy-900 dark:bg-teal-600 dark:border-teal-600'
                : 'bg-white dark:bg-navy-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-teal-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Award}
          title={
            certificates.length === 0
              ? 'No Certificates Added Yet'
              : `No certificates in "${category}"`
          }
          description="This gallery stays intentionally clean until you add your real, verified certificates. Paste images/PDFs into public/assets/certificates/ and add an entry below."
          filePathHint="src/data/certificates.js"
          codeSnippet={certificates.length === 0 ? EXAMPLE_SNIPPET : undefined}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((cert) => (
            <article
              key={cert.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 overflow-hidden shadow-subtle flex flex-col"
            >
              {cert.imageUrl && (
                <div className="h-44 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-navy-950 overflow-hidden">
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-2">
                    <span>{cert.category}</span>
                    <span>{cert.date}</span>
                  </div>
                  <h2 className="text-lg font-bold text-navy-900 dark:text-white leading-snug">
                    {cert.title}
                  </h2>
                  <p className="text-xs font-medium text-teal-700 dark:text-teal-400 mt-1">
                    {cert.issuer}
                  </p>
                  {cert.description && (
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-2.5 leading-relaxed">
                      {cert.description}
                    </p>
                  )}
                </div>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
