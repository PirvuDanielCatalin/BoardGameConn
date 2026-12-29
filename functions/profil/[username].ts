import { serveProfileShell } from '../../src/lib/serve-profile-shell';
import type { PagesFunction } from '../../src/lib/pages-env';

export const onRequestGet: PagesFunction<{ username: string }> = (context) =>
  serveProfileShell(context);
