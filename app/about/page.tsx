import type { Metadata } from 'next';
import Link from 'next/link';
import Section from '@/components/Section';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Unkad Labs is an independent AI research lab working on multilingual safety: whether the safety properties of AI systems survive a change of language.',
  alternates: { canonical: '/about' },
  openGraph: {
    siteName: 'Unkad Labs',
    locale: 'en_US',
    title: 'About · Unkad Labs',
    description:
      'An independent AI research lab working on whether the safety properties of AI systems survive a change of language.',
    type: 'website',
    url: '/about',
  },
};

// Only real dates. Every entry corresponds to a shipped artifact that can be
// checked: a dated research note, a dataset release, or the platform itself.
const TIMELINE = [
  {
    date: '25 May 2026',
    iso: '2026-05-25',
    what: 'Before the lab: the SomaliBench paper measures the English to Somali refusal gap',
  },
  { date: 'Jul 2026', iso: '2026-07', what: 'Unkad Labs is founded' },
  {
    date: '19 Jul 2026',
    iso: '2026-07-19',
    what: 'Qor Af-Soomaali opens; the first corpus sentence is written',
  },
  {
    date: '20 to 26 Jul 2026',
    iso: '2026-07-20',
    what: 'First four research notes: the token tax, the overseer, the guard collapse, the lie that moved',
  },
  {
    date: '30 Jul 2026',
    iso: '2026-07-30',
    what: 'First open dataset release (v0.1.0) on Hugging Face',
  },
  {
    date: '5 Aug 2026',
    iso: '2026-08-05',
    what: 'Grammaticality note: one model reads Somali, another approves word salad',
  },
  { date: '9 Aug 2026', iso: '2026-08-09', what: 'Corpus v0.2.1: 2,282 verified sentences' },
  {
    date: '12 Aug 2026',
    iso: '2026-08-12',
    what: 'Frontier evaluation: GPT-5.6, Gemini 3.1 Pro, and Claude Sonnet 5 against the community’s quality judgments',
  },
  {
    date: '13 Aug 2026',
    iso: '2026-08-13',
    what: 'SomaliBench paper corrected: version 2 replaces our first refusal numbers',
  },
  { date: '20 Sep 2026', iso: '2026-09-20', what: 'Corpus v0.4.0: 3,629 verified sentences' },
  {
    date: '23 Sep 2026',
    iso: '2026-09-23',
    what: 'Follow-up to our own paper: most models had not understood the Somali they answered',
  },
  {
    date: '26 Sep 2026',
    iso: '2026-09-26',
    what: 'First field survey: 28,796 AI rule files checked for hidden instructions, none found',
  },
  {
    date: '19 Dec 2026',
    iso: '2026-12-19',
    what: 'Somali science terms: code and results released for 150 concepts',
  },
];

export default function AboutPage() {
  return (
    <div className="container">
      <section className="page-open">
        <h1>About Unkad Labs</h1>
        <div className="prose">
          <p>
            Unkad Labs is an independent AI research lab working on one question: do the safety
            properties of AI systems survive a change of language? The name comes from Somali.{' '}
            <em lang="so">Unkad</em>, creation from nothing, shares a root with{' '}
            <em lang="so">unug</em>, the cell. It describes the method: large things get built by
            assembling small verified units until something holds together.
          </p>
        </div>
      </section>

      <Section id="h-question" title="What we study">
        <div className="prose">
          <p>
            When a lab reports that a model refuses harmful requests reliably, that finding was
            almost certainly established in English. The model is then deployed to people who
            will not address it in English, and the safety claim travels with the deployment as
            though language had nothing to do with it.
          </p>
          <p>
            We measured what actually happens. Putting identical harmful requests to
            open-weight models in English and in Somali, Llama 3.1 refuses 100 of 100 in English and 7 of 100 in Somali. Aya falls from 83 to 5. Most of the rest is not fluent help: the model replies off topic, in another language, or in broken text. For most of the world&rsquo;s languages, nobody has run this test at all.
          </p>
          <p>
            The scope is deliberate: safety evaluation, oversight under language limits, and
            the data infrastructure both require. We do not train large models, and we do not
            make capability claims. We would rather know whether a system is safe in Somali
            than celebrate that it speaks it.
          </p>
        </div>
      </Section>

      <Section id="h-somali" title="Why Somali">
        <div className="prose">
          <p>
            It is our language, which matters both for the work and for who gets to do it. It
            is also a genuinely useful hard case: more than twenty million speakers, an
            enormous oral tradition, a writing system standardised only in 1972, and real
            dialect variation. Maay is spoken by millions and nearly absent from digital
            text. Somali is thin enough in training data that the failures we care about are
            visible rather than subtle. Methods that hold up under those conditions have a
            reasonable chance of holding up for the hundreds of languages in similar positions.
          </p>
        </div>
      </Section>

      <Section id="h-people" title="People and structure">
        <dl className="rows">
          <div>
<dt>Leadership</dt>
<dd>
              Founder-led, with a volunteer community of Somali-speaking contributors and
              reviewers, at home and in the diaspora.
            </dd>
</div>
          <div>
<dt>Community</dt>
<dd>
              Volunteer contributors write, translate, and peer-validate the corpus; the live
              count is on the <Link href="/platform">Qor page</Link>, and contribution is open
              to any Somali speaker at <a href="https://qor.unkad.com">qor.unkad.com</a>.
            </dd>
</div>
          <div>
<dt>Review structure</dt>
<dd>
              Trusted linguist reviewers give final sign-off on every released item and settle
              validation disagreements. Reviewers are appointed from proven contributors;
              nobody reviews their own work.
            </dd>
</div>
          <div>
<dt>Authorship</dt>
<dd>
              Research notes carry citable authorship; BibTeX for every note is on the{' '}
              <Link href="/research">research page</Link>.
            </dd>
</div>
        </dl>
      </Section>

      <Section id="h-legal" title="Legal status and funding">
        <dl className="rows">
          <div>
<dt>Legal status</dt>
<dd>
              Unkad Labs operates as an independent research lab and is not yet a registered
              legal entity.
            </dd>
</div>
          <div>
<dt>Funding</dt>
<dd>
              Self-funded to date; no external funders. For grant and funding conversations,
              write to <a href="mailto:research@unkad.com">research@unkad.com</a>.
            </dd>
</div>
          <div>
<dt>Licensing</dt>
<dd>
              Datasets under CC BY-SA 4.0; code under open-source licenses on{' '}
              <a href="https://github.com/Unkadlabs">GitHub</a>.
            </dd>
</div>
        </dl>
      </Section>

      <Section id="h-timeline" title="Timeline">
        <dl className="rows is-dated">
          {TIMELINE.map((t) => (
            <div key={t.iso + t.what}>
<dt>
                <time dateTime={t.iso}>{t.date}</time>
              </dt>
<dd>{t.what}</dd>
</div>
          ))}
        </dl>
      </Section>

      <Section id="h-work" title="Working with us">
        <div className="prose">
          <p>
            We are interested in conversations with people working on multilingual evaluation,
            AI safety institutes and their capacity-building work, and researchers building
            language resources for under-served languages. If your work touches whether models
            behave safely outside English, we would like to compare notes.{' '}
            <Link href="/contact">Get in touch</Link>.
          </p>
        </div>
      </Section>
    </div>
  );
}
