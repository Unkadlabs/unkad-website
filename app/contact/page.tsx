import type { Metadata } from 'next';
import Link from 'next/link';
import Section from '@/components/Section';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Reach Unkad Labs: research collaborations, replications, funding, contributors, and language communities. research@unkad.com and info@unkad.com.',
  alternates: { canonical: '/contact' },
  openGraph: {
    siteName: 'Unkad Labs',
    locale: 'en_US',
    title: 'Contact · Unkad Labs',
    description:
      'How to reach Unkad Labs: research collaborations, funding conversations, and contributing.',
    type: 'website',
    url: '/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="container">
      <section className="page-open">
        <h1>Write to us</h1>
        <p className="address">
          <a href="mailto:research@unkad.com">research@unkad.com</a>
        </p>
        <div className="prose">
          <p>
            For research collaborations, replications, funding, or adapting Qor to another
            language community. Both addresses are monitored.
          </p>
        </div>
      </section>

      <Section id="h-directory" title="Directory">
        <dl className="rows">
          <div>
<dt>Research and replication</dt>
<dd>
              <a href="mailto:research@unkad.com">research@unkad.com</a> for collaborations, replications, and student programs. Name your institution; every dataset and
              codebase is citable today, and BibTeX is on the{' '}
              <Link href="/research">research page</Link>.
            </dd>
</div>
          <div>
<dt>General and institutional</dt>
<dd>
              <a href="mailto:info@unkad.com">info@unkad.com</a> for everything else.
            </dd>
</div>
          <div>
<dt>Funding</dt>
<dd>
              <a href="mailto:research@unkad.com">research@unkad.com</a> with the subject{' '}
              <em>Funding</em>; we respond with our current prospectus.
            </dd>
</div>
          <div>
<dt>Contributors</dt>
<dd>
              No email needed. Start at{' '}
              <a href="https://qor.unkad.com">qor.unkad.com</a>. Writing, translating, or
              validating takes minutes and works on a phone.
            </dd>
</div>
          <div>
<dt>Language communities</dt>
<dd>
              The entire platform is{' '}
              <a href="https://github.com/Unkadlabs/qor-af-soomaali">open source</a>. If you
              want it for your own language, write with the subject <em>Deploy</em> and tell us
              about your community.
            </dd>
</div>
        </dl>
        <p className="note-meta">
          <a href="https://github.com/Unkadlabs">GitHub</a>
          <a href="https://huggingface.co/unkadlabs">Hugging Face</a>
          <a href="https://x.com/unkadlabs">X</a>
          <a href="https://www.linkedin.com/company/136166625">LinkedIn</a>
        </p>
      </Section>
    </div>
  );
}
