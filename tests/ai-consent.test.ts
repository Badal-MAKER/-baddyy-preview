/** Part 6.6 — Apple 5.1.2(i): explicit consent before site texts go to a third-party AI server. */
import { describe, expect, it } from 'vitest';
import { aiConsentHost, isLocalAiHost } from '../src/ai/consent';

describe('AI consent', () => {
  it('local and LAN servers never ask', () => {
    for (const u of ['http://localhost:11434/v1', 'http://127.0.0.1:1234/v1', 'http://192.168.1.10:11434/v1', 'http://10.0.0.5:8080/v1', 'http://studio.local:11434/v1']) {
      expect(isLocalAiHost(u), u).toBe(true);
      expect(aiConsentHost({ baseUrl: u }), u).toBeNull();
    }
  });
  it('a third-party server asks once per host; a different host asks again', () => {
    expect(aiConsentHost({ baseUrl: 'https://api.example-ai.com/v1' })).toBe('api.example-ai.com');
    expect(aiConsentHost({ baseUrl: 'https://api.example-ai.com/v1', consentedHost: 'api.example-ai.com' })).toBeNull();
    expect(aiConsentHost({ baseUrl: 'https://other.example.net/v1', consentedHost: 'api.example-ai.com' })).toBe('other.example.net');
  });
});
