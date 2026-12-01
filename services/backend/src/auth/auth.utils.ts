import type { CookieSerializeOptions } from '@fastify/cookie';

export function safeRedirectPath(value: string | undefined): string {
  return value && /^\/(?![/\\])/.test(value) ? value : '/lobby';
}

/** Short-lived OAuth state must accompany Google's top-level redirect back to the API. */
export function transactionCookieOptions(backendUrl: string, maxAge: number): CookieSerializeOptions {
  return { path: '/', httpOnly: true, sameSite: 'lax', secure: new URL(backendUrl).protocol === 'https:', maxAge };
}

/** The session cookie accompanies cross-site frontend requests; HTTPS requires SameSite=None and Secure. */
export function sessionCookieOptions(backendUrl: string): CookieSerializeOptions {
  const isHttps = new URL(backendUrl).protocol === 'https:';
  return { path: '/', httpOnly: true, sameSite: isHttps ? 'none' : 'lax', secure: isHttps };
}
