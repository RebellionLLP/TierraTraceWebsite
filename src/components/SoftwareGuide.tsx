import { ArrowUpRight } from 'lucide-react';
import { formatDate } from '../data/insights';
import { GUIDE_CHECKED, type SoftwareGuide as Guide } from '../data/softwareGuides';
import { Container, Reveal, SectionHeading } from './ui';

/** A comparison table and the questions buyers ask, for the software pages. Copy lives in src/data/softwareGuides.ts. */
export function SoftwareGuide({ guide }: { guide: Guide }) {
  const { table, faq } = guide;
  return (
    <>
      <section id="guide" className="scroll-mt-28 border-t border-tt-border bg-[#fafbfa] py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow={table.eyebrow} title={table.title} accent={table.accent} lead={table.lead} />
          <table className="mt-12 block w-full overflow-hidden rounded-[24px] border border-tt-border bg-white text-left text-[16px] leading-[1.55] md:table md:border-separate md:border-spacing-0">
            <thead className="sr-only md:not-sr-only md:table-header-group">
              <tr>
                {table.head.map((h) => (
                  <th key={h} scope="col" className="border-b border-tt-border px-6 py-4 text-[14px] font-semibold text-tt-muted">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="block md:table-row-group">
              {table.rows.map((r) => (
                <tr key={r[0]} className="group block border-b border-tt-border p-5 last:border-b-0 md:table-row md:p-0">
                  {r.map((cell, i) => {
                    const box = 'block md:table-cell md:border-b md:border-tt-border md:px-6 md:py-5 md:align-top md:group-last:border-b-0';
                    return i === 0 ? (
                      <th key={i} scope="row" className={`${box} font-semibold text-tt-ink md:w-[34%]`}>{cell}</th>
                    ) : (
                      <td key={i} className={`${box} mt-3 text-tt-muted md:mt-0`}>
                        <span aria-hidden className="block text-[13px] font-semibold text-tt-ink/70 md:hidden">{table.head[i]}</span>
                        {cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          {table.sources && (
            <div className="mt-8 text-[14px] text-tt-muted">
              <p>
                Checked against the official pages on {formatDate(GUIDE_CHECKED)}. {table.note}
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {table.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-tt-green-ink underline underline-offset-4">
                      {s.label} <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>

      <section id="questions" className="scroll-mt-28 border-t border-tt-border bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="Questions" title={faq.title} accent={faq.accent} />
          <div className="space-y-9">
            {faq.items.map((x) => (
              <Reveal key={x.q}>
                <h3 className="text-[20px] font-semibold leading-snug tracking-tight">{x.q}</h3>
                <p className="mt-2.5 text-[16px] leading-[1.65] text-tt-muted">{x.a}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
