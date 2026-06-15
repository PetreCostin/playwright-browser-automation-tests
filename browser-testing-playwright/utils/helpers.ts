/**
 * Generates a random alphanumeric string of the given length.
 */
export function randomString(length = 8): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Generates a random email address using a random local part.
 */
export function randomEmail(domain = 'test.com'): string {
  return `user_${randomString(6).toLowerCase()}@${domain}`;
}

/**
 * Formats a Date object as YYYY-MM-DD.
 */
export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Returns today's date formatted as YYYY-MM-DD.
 */
export function today(): string {
  return formatDate(new Date());
}

/**
 * Pauses execution for the given number of milliseconds.
 * Prefer Playwright's built-in waitFor methods; use this only as a last resort.
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
