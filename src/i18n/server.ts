import { cookies } from 'next/headers';
import { LOCALE_COOKIE, resolveLocale, type Locale } from './config';

/** The user's chosen language, read from the cookie on the server. */
export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  return resolveLocale(store.get(LOCALE_COOKIE)?.value);
}
