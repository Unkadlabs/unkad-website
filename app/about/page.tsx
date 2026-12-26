import type { Metadata } from 'next';
import Link from 'next/link';
import Section from '@/components/Section';
import Year from '@/components/lab/Year';
import { shortDate } from '@/lib/articles';
import { SHIPPED } from '@/lib/timeline';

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

export default function AboutPage() {
  return (
    <>
      <section className="container page-open">
        <h1>
          <span lang="so">Unkad</span> means creation from nothing
        </h1>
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

      <section className="act" aria-labelledby="h-timeline">
        <h2 id="h-timeline" className="container giant">
          What we shipped in 2026, one bar a day
        </h2>
        <Year shipped={SHIPPED} />
        <details className="container method">
          <summary>The same record as a list</summary>
          <dl className="rows is-dated">
            {SHIPPED.map((s) => (
              <div key={s.date + s.what}>
                <dt>
                  <time dateTime={s.date}>{shortDate(s.date)}</time>
                </dt>
                <dd>{s.what}</dd>
              </div>
            ))}
          </dl>
        </details>
      </section>

      <div className="container">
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
    </>
  );
}
