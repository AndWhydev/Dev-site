/**
 * First-touch attribution. On a visitor's first page view we store where they
 * came from (UTMs, referrer host, ad click IDs, landing page) in localStorage,
 * and every form submission and booking link carries it to GoHighLevel as
 * lead_source, lead_referrer and lead_landing_page (plus gclid for Google Ads).
 *
 * lead_source is one channel: AI, Google Ads, Meta, SEO, Google Business
 * Profile, LinkedIn, Email, Referral, the utm_source, or Direct. It is worked
 * out when read, so visitors stored before a rule changed still get the
 * current label.
 */

const KEY = 'awl_first_touch';

/** Referrer hosts (and utm_source values) counted as AI assistants. */
const AI_HOSTS = [
  'chatgpt.com',
  'chat.openai.com',
  'openai.com',
  'perplexity.ai',
  'gemini.google.com',
  'copilot.microsoft.com',
  'copilot.cloud.microsoft',
  'copilot.com',
  'claude.ai',
  'chat.deepseek.com',
  'grok.com',
  'meta.ai',
  'chat.mistral.ai',
  'you.com',
  'poe.com',
];

/** Referrer hosts counted as search engines (organic search, so SEO). */
const SEARCH_HOSTS = [
  'bing.com',
  'duckduckgo.com',
  'search.yahoo.com',
  'ecosia.org',
  'search.brave.com',
  'yandex.com',
  'baidu.com',
];

const META_HOSTS = ['facebook.com', 'instagram.com', 'messenger.com', 'threads.net', 'threads.com'];
const META_UTM = ['facebook', 'fb', 'instagram', 'ig', 'meta', 'an', 'msg', 'threads'];

export interface FirstTouch {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  /** Referring site's host, '' when direct or internal. */
  referrer: string;
  /** Path (and non-UTM query) of the first page viewed. */
  landing_page: string;
  /** Google Ads click ID (gclid, or gbraid/wbraid on iOS), '' when none. */
  gclid?: string;
  /** Google Ads click ID from a later visit, kept when the first visit had none. */
  later_gclid?: string;
  /** True when the first visit carried a Meta click ID (fbclid). */
  fbclid?: boolean;
  /** The channel, see the file comment. Recomputed by getFirstTouch. */
  source: string;
  /** ISO time of the first visit. */
  first_seen: string;
}

const matches = (host: string, list: string[]) =>
  list.some((h) => host === h || host.endsWith(`.${h}`));

const isGoogleSearch = (host: string) =>
  /^(www\.)?google\.[a-z.]+$/.test(host) || host === 'news.google.com';

/** The channel for a stored first touch. Order matters: first match wins. */
export function classify(ft: Omit<FirstTouch, 'source'> & { source?: string }): string {
  const ref = ft.referrer.toLowerCase();
  const src = ft.utm_source.toLowerCase().replace(/^www\./, '');
  const med = ft.utm_medium.toLowerCase();
  const camp = ft.utm_campaign.toLowerCase();
  // Stored before click IDs were kept: the old summary said 'Google Ads'.
  const hadGclid = !!ft.gclid || ft.source === 'Google Ads';

  if (matches(ref, AI_HOSTS) || matches(src, AI_HOSTS) || ['chatgpt', 'perplexity', 'copilot', 'gemini', 'claude'].includes(src)) return 'AI';
  if (hadGclid || (src === 'google' && /cpc|ppc|paid/.test(med))) return 'Google Ads';
  if (src === 'gbp' || camp === 'gbp' || /business.?profile|gmb/.test(camp)) return 'Google Business Profile';
  if (META_UTM.includes(src) || ft.fbclid || matches(ref, META_HOSTS)) return 'Meta';
  if (src === 'linkedin' || matches(ref, ['linkedin.com', 'lnkd.in'])) return 'LinkedIn';
  if (med === 'email' || src === 'newsletter') return 'Email';
  if (isGoogleSearch(ref) || matches(ref, SEARCH_HOSTS) || (med === 'organic' && src)) return 'SEO';
  if (src) return ft.utm_source;
  if (ref) return 'Referral';
  return 'Direct';
}

/** Drops personal details (email, phone, name) that arrive in a link. */
function withoutPersonal(page: string): string {
  const [path, query = ''] = page.split('?');
  const kept = [...new URLSearchParams(query)].filter(([k, v]) => !/mail|phone|mobile|name|address/i.test(k) && !v.includes('@'));
  const qs = new URLSearchParams(kept).toString();
  return path + (qs ? `?${qs}` : '');
}

const googleClickId = (params: URLSearchParams) =>
  params.get('gclid') || params.get('gbraid') || params.get('wbraid') || '';

/**
 * Adds a later Google Ads click: its ID is always sent, and a visitor whose
 * first visit was Direct counts as Google Ads. Any other first source stays.
 */
function withLaterClick(stored: FirstTouch): FirstTouch {
  const ft = { ...stored, landing_page: withoutPersonal(stored.landing_page ?? '') };
  const source = classify(ft);
  if (!ft.later_gclid) return { ...ft, source };
  return { ...ft, gclid: ft.gclid || ft.later_gclid, source: source === 'Direct' ? 'Google Ads' : source };
}

function capture(): FirstTouch {
  const params = new URLSearchParams(location.search);
  let referrer = '';
  try {
    const r = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : '';
    if (r && r !== location.hostname.replace(/^www\./, '')) referrer = r;
  } catch {}

  const landing = new URLSearchParams(params);
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'fbclid'].forEach((k) => landing.delete(k));
  const qs = landing.toString();

  const ft = {
    utm_source: params.get('utm_source') ?? '',
    utm_medium: params.get('utm_medium') ?? '',
    utm_campaign: params.get('utm_campaign') ?? '',
    referrer,
    landing_page: withoutPersonal(location.pathname + (qs ? `?${qs}` : '')),
    gclid: googleClickId(params),
    fbclid: params.has('fbclid'),
    first_seen: new Date().toISOString(),
  };
  return { ...ft, source: classify(ft) };
}

/** Records the first touch once. Later page views only add a new Google Ads click ID. */
export function recordFirstTouch(): void {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) { localStorage.setItem(KEY, JSON.stringify(capture())); return; }
    const click = googleClickId(new URLSearchParams(location.search));
    const ft = JSON.parse(raw) as FirstTouch;
    if (click && click !== ft.gclid) localStorage.setItem(KEY, JSON.stringify({ ...ft, later_gclid: click }));
  } catch {}
}

/** The stored first touch, or this page view's if storage is unavailable. */
export function getFirstTouch(): FirstTouch {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      return withLaterClick(JSON.parse(raw) as FirstTouch);
    }
  } catch {}
  return capture();
}

/** The GHL custom fields, keyed by their field keys without `contact.`. */
export function leadFields(ft: FirstTouch = getFirstTouch()) {
  return {
    lead_source: ft.source,
    lead_referrer: ft.referrer,
    lead_landing_page: ft.landing_page,
  };
}
