import type { Handle } from '@sveltejs/kit';
import { env } from '$env/dynamic/public';

// While moving to the new server: set PUBLIC_MAINTENANCE=true in Vercel and
// redeploy. Every address then gets this one page (503, so search engines
// know it's only for a short while), and nothing else runs: no uploads, no
// downloads, no database. Delete the variable and redeploy to undo.

// On for the move. To undo: set this back to false (or revert the commit).
const MAINTENANCE = true;

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Simple Transfer is moving</title>
<link rel="icon" href="/favicon/favicon.ico">
<style>
  html, body { height: 100%; margin: 0; }
  body {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    padding: 0 24px; box-sizing: border-box; text-align: center;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    background: #fff; color: #000;
  }
  img { width: 64px; height: 64px; border-radius: 16px; }
  h1 { margin: 32px 0 0; font-size: 32px; font-weight: 600; letter-spacing: -0.02em; }
  p { margin: 12px 0 0; max-width: 28rem; color: #525252; font-size: 17px; line-height: 1.5; }
  @media (prefers-color-scheme: dark) {
    body { background: #0a0a0a; color: #fff; }
    p { color: #a3a3a3; }
    img { box-shadow: 0 0 0 1px #333; }
  }
</style>
</head>
<body>
  <img src="/favicon/android-chrome-192x192.png" alt="">
  <h1>Simple Transfer is moving</h1>
  <p>I'm moving it to a new server, with a fresh new look. It will be back in a few minutes.</p>
</body>
</html>`;

export const handle: Handle = async ({ event, resolve }) => {
	if (!MAINTENANCE && env.PUBLIC_MAINTENANCE !== 'true') return resolve(event);
	const api = event.url.pathname.startsWith('/api/');
	return new Response(api ? 'Simple Transfer is moving. Back in a few minutes.' : page, {
		status: 503,
		headers: {
			'content-type': api ? 'text/plain; charset=utf-8' : 'text/html; charset=utf-8',
			'retry-after': '1800',
			'cache-control': 'no-store'
		}
	});
};
