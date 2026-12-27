import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { saveChoice, savedChoice, startAnalytics, type Choice } from '../../lib/analytics';

const OPEN = 'tt-open-consent';
/** Shows the question again, so a visitor can change their answer (footer button). */
export const openConsent = () => window.dispatchEvent(new Event(OPEN));

const button = 'tt-press h-11 flex-1 rounded-full border border-tt-ink px-5 text-[15px] font-semibold';

/** Asks once whether we may count visits. Both answers are equally easy, and the page works either way. */
export function ConsentBar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = savedChoice();
    if (saved === 'yes') startAnalytics();
    if (saved === null) setOpen(true);
    const show = () => setOpen(true);
    window.addEventListener(OPEN, show);
    return () => window.removeEventListener(OPEN, show);
  }, []);

  if (!open) return null;
  const answer = (choice: Choice) => {
    saveChoice(choice);
    setOpen(false);
  };
  return (
    <section
      aria-label="Analytics choice"
      className="fixed inset-x-3 bottom-3 z-40 rounded-2xl border border-tt-border bg-white p-5 text-tt-ink shadow-[0_12px_40px_-12px_rgba(8,12,15,0.35)] sm:inset-x-auto sm:left-5 sm:bottom-5 sm:w-[380px]"
    >
      <p className="text-[15px] leading-[1.55]">
        May we use Google Analytics to see which pages people read? It sets cookies. We do not use it for advertising.{' '}
        <Link to="/privacy" className="underline underline-offset-4">
          Privacy policy
        </Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" className={`${button} bg-white`} onClick={() => answer('no')}>
          No thanks
        </button>
        <button type="button" className={`${button} bg-tt-ink text-white`} onClick={() => answer('yes')}>
          Accept
        </button>
      </div>
    </section>
  );
}
