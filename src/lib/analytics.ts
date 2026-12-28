// Google Analytics, loaded only after the visitor accepts it. Until then nothing is sent to Google and no
// cookie is set. The privacy policy (data/support/legal.ts, sections 6 and 7) describes this: keep both in step.
const ID = 'G-XLY7740SRE';
const KEY = 'tt-analytics';

export type Choice = 'yes' | 'no';
type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } & Record<string, unknown>;
const win = () => window as unknown as GtagWindow;

export function savedChoice(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'yes' || v === 'no' ? v : null;
  } catch {
    return null; // storage blocked: ask again next time, and load nothing meanwhile
  }
}

export function saveChoice(choice: Choice) {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    /* storage blocked: the choice lasts for this page only */
  }
  if (choice === 'yes') startAnalytics();
  else stopAnalytics();
}

export function startAnalytics() {
  const w = win();
  w[`ga-disable-${ID}`] = false;
  if (w.gtag) return;
  w.dataLayer = [];
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params -- gtag.js reads the Arguments object, not an array
    w.dataLayer!.push(arguments);
  };
  w.gtag('js', new Date());
  w.gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
  document.head.append(s);
}

function stopAnalytics() {
  win()[`ga-disable-${ID}`] = true;
  for (const c of document.cookie.split('; ')) {
    const name = c.split('=')[0];
    if (!/^_ga(_|$)/.test(name)) continue;
    for (const domain of ['', '; domain=.tierratrace.in']) document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
}

/** Counts a sent form. Pass the form's name only, never anything the visitor typed. */
export function trackLead(form: 'contact' | 'support') {
  if (savedChoice() === 'yes') win().gtag?.('event', form === 'contact' ? 'generate_lead' : 'support_request', { form });
}
