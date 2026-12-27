import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronRight, CircleCheck, Square } from 'lucide-react';
import { CTA } from '../../components/Closing';
import { FeatureGrid } from '../../components/product';
import { Container, PrimaryButton, Reveal, SecondaryButton, SectionHeading } from '../../components/ui';
import { INDUSTRY_PAGES, type IndustryPageContent, type Source } from '../../data/industryPages';
import { formatDate } from '../../data/insights';
import { usePageMeta } from '../../lib/usePageMeta';
import { NotFoundPanel } from '../support/NotFoundPanel';

export default function IndustryPage() {
  const { slug } = useParams<{ slug: string }>();
  const p = INDUSTRY_PAGES.find((x) => x.slug === slug);
  return p ? <Industry key={p.slug} p={p} /> : <NotFoundPanel area="Industry" back="/" />;
}

function SourceLink({ s }: { s: Source }) {
  return (
    <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-tt-green-ink underline underline-offset-4">
      {s.label} <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Industry({ p }: { p: IndustryPageContent }) {
  usePageMeta({ title: p.title, description: p.description, path: `/industries/${p.slug}` });
  const { records, rules, checklist } = p;

  return (
    <>
      <section className="pb-20 pt-10 sm:pb-28 sm:pt-16">
        <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5 text-[14px] text-tt-muted">
                <li>
                  <Link to="/" className="hover:text-tt-ink">Home</Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li aria-current="page" className="font-medium text-tt-ink">{p.name}</li>
              </ol>
            </nav>
            <h1 className="mt-6 text-[40px] font-bold leading-[1.08] tracking-[-0.03em] text-balance sm:text-[56px]">
              {p.h1[0]} <span className="block text-tt-green-ink">{p.h1[1]}</span>
            </h1>
            <p className="mt-7 max-w-[560px] text-[18px] leading-[1.65] text-tt-muted text-pretty">{p.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <PrimaryButton to="/contact?s=pilot">Request Pilot</PrimaryButton>
              <SecondaryButton to="checklist">See the checklist</SecondaryButton>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2">
              {p.proof.map((x) => (
                <li key={x} className="inline-flex items-center gap-2 text-[15px] font-medium text-tt-ink/80">
                  <CircleCheck className="h-4 w-4 text-tt-green-ink" aria-hidden /> {x}
                </li>
              ))}
            </ul>
          </div>
          <img
            src={p.image.src}
            srcSet={p.image.srcSet}
            sizes="(max-width: 767px) 360px, 560px"
            alt={p.image.alt}
            className="aspect-[4/3] w-full rounded-[28px] object-cover"
          />
        </Container>
      </section>

      <section id="records" className="scroll-mt-28 bg-[#fafbfa] py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Records" title={records.title} accent={records.accent} lead={records.lead} />
          <table className="mt-12 block w-full overflow-hidden rounded-[24px] border border-tt-border bg-white text-left text-[16px] leading-[1.55] md:table md:border-separate md:border-spacing-0">
            <thead className="sr-only md:not-sr-only md:table-header-group">
              <tr>
                {records.head.map((h) => (
                  <th key={h} scope="col" className="border-b border-tt-border px-6 py-4 text-[14px] font-semibold text-tt-muted">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="block md:table-row-group">
              {records.rows.map((r) => (
                <tr key={r[0]} className="group block border-b border-tt-border p-5 last:border-b-0 md:table-row md:p-0">
                  {r.map((cell, i) => {
                    const box = 'block md:table-cell md:border-b md:border-tt-border md:px-6 md:py-5 md:align-top md:group-last:border-b-0';
                    return i === 0 ? (
                      <th key={i} scope="row" className={`${box} font-semibold text-tt-ink md:w-[36%]`}>{cell}</th>
                    ) : (
                      <td key={i} className={`${box} mt-3 text-tt-muted md:mt-0`}>
                        <span aria-hidden className="block text-[13px] font-semibold text-tt-ink/70 md:hidden">{records.head[i]}</span>
                        {cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </Container>
      </section>

      <section id="rules" className="scroll-mt-28 py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="EU rules" title={rules.title} accent={rules.accent} />
          <ul className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {rules.points.map((x) => (
              <li key={x.title} className="border-t border-tt-border pt-6">
                <h3 className="text-[21px] font-semibold leading-snug tracking-tight">{x.title}</h3>
                <p className="mt-2.5 text-[16px] leading-[1.65] text-tt-muted">{x.text}</p>
                <p className="mt-3 flex flex-col gap-1 text-[14px]">
                  {x.sources.map((s) => (
                    <SourceLink key={s.label} s={s} />
                  ))}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[14px] text-tt-muted">
            Last checked against the official pages on {formatDate(p.updated)}. This is general information, not legal advice.
          </p>
        </Container>
      </section>

      <FeatureGrid tinted eyebrow="What TierraTrace does" title="Keep the trail" accent="as you work." features={p.features} />

      <section id="checklist" className="scroll-mt-28 py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Free checklist" title={checklist.title} accent={checklist.accent} lead={checklist.lead} />
            <h3 className="mt-10 text-[20px] font-semibold leading-snug tracking-tight">Free one-order trace test</h3>
            <p className="mt-2.5 text-[16px] leading-[1.65] text-tt-muted">
              Choose one past order, and we follow it back through your own records and list the gaps. Contact us, and we agree
              the scope with your company.
            </p>
            <Link to="/contact" className="mt-4 inline-flex items-center gap-1.5 font-semibold text-tt-green-ink hover:underline">
              Ask for a trace test <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
          </div>
          <ul className="rounded-[24px] border border-tt-border bg-white p-6 sm:p-8">
            {checklist.items.map((x) => (
              <li key={x} className="flex gap-3 border-b border-tt-border py-4 text-[16px] leading-[1.55] first:pt-0 last:border-b-0 last:pb-0">
                <Square className="mt-1 h-4 w-4 shrink-0 text-tt-green-ink" aria-hidden /> {x}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="questions" className="scroll-mt-28 bg-[#fafbfa] py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading eyebrow="Questions" title="What exporters" accent="ask first." />
            <ul className="mt-8 space-y-3 text-[16px]">
              {p.related.map((r) => (
                <li key={r.to}>
                  <Link to={r.to} className="inline-flex items-center gap-1.5 font-semibold text-tt-green-ink hover:underline">
                    {r.label} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-9">
            {p.faq.map((x) => (
              <Reveal key={x.q}>
                <h3 className="text-[20px] font-semibold leading-snug tracking-tight">{x.q}</h3>
                <p className="mt-2.5 text-[16px] leading-[1.65] text-tt-muted">{x.a}</p>
                {x.source && (
                  <p className="mt-2 text-[14px]">
                    <SourceLink s={x.source} />
                  </p>
                )}
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <CTA />
    </>
  );
}
