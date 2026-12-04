/** Which AI servers are local, and when the user must agree before site texts leave the device. */

/** localhost, private LAN ranges and *.local are "local AI"; anything else is a third-party server. */
export function isLocalAiHost(url: string): boolean {
  try {
    const h = new URL(/^https?:\/\//.test(url) ? url : `http://${url}`).hostname;
    return h === 'localhost' || h.endsWith('.local') || /^127\./.test(h) || /^10\./.test(h) || /^192\.168\./.test(h) || /^172\.(1[6-9]|2\d|3[01])\./.test(h) || h === '[::1]';
  } catch { return true; }
}

/**
 * Apple 5.1.2(i): before site texts go to a third-party (non-local) AI server, ask once per host and remember
 * the answer. Returns the host that still needs consent, or null (local server or already agreed).
 */
export function aiConsentHost(cfg: { baseUrl: string; consentedHost?: string }): string | null {
  if (isLocalAiHost(cfg.baseUrl)) return null;
  let host = '';
  try { host = new URL(/^https?:\/\//.test(cfg.baseUrl) ? cfg.baseUrl : `http://${cfg.baseUrl}`).host; } catch { return null; }
  return host && host !== cfg.consentedHost ? host : null;
}
