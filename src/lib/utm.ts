const KEY = "lp_utm";
const FIELDS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "yclid", "fbclid"];

/** Save UTM params of the landing URL into sessionStorage (last touch within a session). */
export function captureUtm() {
  try {
    const sp = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const f of FIELDS) {
      const v = sp.get(f);
      if (v) found[f] = v.slice(0, 150);
    }
    if (Object.keys(found).length) sessionStorage.setItem(KEY, JSON.stringify(found));
  } catch {
    /* storage disabled */
  }
}

export function readUtm(): Record<string, string> | undefined {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : undefined;
  } catch {
    return undefined;
  }
}
