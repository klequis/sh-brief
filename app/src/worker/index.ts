/**
 * The site's only server code: a daily rebuild (see scheduled below) and two
 * routes:
 * - /api/events: Meetup serves the iCal feed with no
 *   Access-Control-Allow-Origin header, so the browser cannot fetch it
 *   directly. This route fetches it server-side and hands back JSON.
 * - /api/donation-progress: the Zeffy donation form's total and latest gifts;
 *   see donationProgress.ts.
 *
 * Everything else is static. assets.run_worker_first is deliberately unset in
 * wrangler.jsonc, so Cloudflare serves any request matching a built file
 * without invoking this script at all — a bug in here cannot take down the home
 * page. Only paths matching no asset arrive, and anything but the two routes
 * gets the 404 the asset server would have returned.
 */
import { parseIcal } from '../lib/parseIcal';
import { handleDonationProgress } from './donationProgress';

const FEED_URL = 'https://www.meetup.com/stanislaus-humanists/events/ical/';
const TIMEOUT_MS = 10_000;

interface Env {
  // Structural rather than Cloudflare's Fetcher: @cloudflare/workers-types
  // declares globals that clash with the DOM types the Solid app compiles
  // against, and this tsconfig is shared by both.
  ASSETS: { fetch(request: Request): Promise<Response> };
  /** Set with `pnpm wrangler secret put ZEFFY_API_KEY`; locally from .dev.vars. */
  ZEFFY_API_KEY?: string;
  /**
   * The Workers Builds deploy hook for the main branch (Settings > Builds >
   * Deploy Hooks). Set with
   * `pnpm wrangler secret put DAILY_REBUILD_DEPLOY_HOOK_URL`. Anyone holding the
   * URL can start a build, so it is a secret, not a var.
   */
  DAILY_REBUILD_DEPLOY_HOOK_URL?: string;
}

/**
 * Starts a production build so the prerendered events, and their Event
 * JSON-LD, are never more than a day old. Visitors get the live list from
 * /api/events, but crawlers and link unfurlers read the HTML baked at build
 * time, which otherwise only changes when someone pushes to main.
 */
async function triggerDailyRebuild(deployHookUrl: string | undefined): Promise<void> {
  if (!deployHookUrl) {
    console.error('daily rebuild skipped: DAILY_REBUILD_DEPLOY_HOOK_URL is not set');
    return;
  }

  const response = await fetch(deployHookUrl, {
    method: 'POST',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) {
    // Thrown so the run shows as failed in the Worker's cron event log.
    throw new Error(`daily rebuild: deploy hook returned HTTP ${response.status}`);
  }

  console.log('daily rebuild: build started');
}

export default {
  // Schedule is in wrangler.jsonc, under triggers.crons.
  async scheduled(
    _controller: unknown,
    env: Env,
    ctx: { waitUntil(promise: Promise<unknown>): void },
  ): Promise<void> {
    ctx.waitUntil(triggerDailyRebuild(env.DAILY_REBUILD_DEPLOY_HOOK_URL));
  },

  async fetch(
    request: Request,
    env: Env,
    ctx: { waitUntil(promise: Promise<unknown>): void },
  ): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/donation-progress') {
      return handleDonationProgress(request, env.ZEFFY_API_KEY, ctx);
    }

    if (url.pathname !== '/api/events') {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', {
        status: 405,
        headers: { allow: 'GET, HEAD' },
      });
    }

    try {
      const response = await fetch(FEED_URL, {
        signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: { accept: 'text/calendar' },
      });

      if (!response.ok) {
        throw new Error(`Feed returned HTTP ${response.status}`);
      }

      const events = parseIcal(await response.text());

      return Response.json(
        { events },
        {
          headers: {
            // No caching yet: measure the real load time before adding it.
            'cache-control': 'no-store',
          },
        },
      );
    } catch (error) {
      // The page falls back to its build-time snapshot on a non-200, so say so
      // plainly rather than returning an empty list that reads as "no events".
      console.error('events feed failed', error);
      return Response.json(
        { error: 'events_unavailable' },
        { status: 503, headers: { 'cache-control': 'no-store' } },
      );
    }
  },
};
