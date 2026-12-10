function allowedOrigin(origin, env) {
  if (!origin) return false;
  const allowedOrigins = (env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  return allowedOrigins.includes(origin);
}

function response(payload, status, origin) {
  const headers = {
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8',
    Vary: 'Origin',
  };
  if (origin) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
    headers['Access-Control-Max-Age'] = '86400';
  }
  return new Response(JSON.stringify(payload), { status, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    const path = url.pathname.replace(/\/+$/, '') || '/';

    if (path !== '/api/journal/views') {
      return response({ error: 'Not found.' }, 404);
    }

    if (!allowedOrigin(origin, env)) {
      return response({ error: 'Origin not allowed.' }, 403);
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': origin,
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Max-Age': '86400',
          'Cache-Control': 'no-store',
          Vary: 'Origin',
        },
      });
    }

    if (request.method !== 'GET' && request.method !== 'POST') {
      return response({ error: 'Method not allowed.' }, 405, origin);
    }

    if (!env.JOURNAL_VIEWS_DB) {
      return response({ error: 'Reader counts are not configured.' }, 503, origin);
    }

    try {
      if (request.method === 'GET') {
        const { results = [] } = await env.JOURNAL_VIEWS_DB
          .prepare(
            'SELECT post_slug AS slug, COUNT(*) AS view_count FROM article_view_events GROUP BY post_slug',
          )
          .all();
        const views = Object.fromEntries(
          results.map((item) => [item.slug, Number(item.view_count)]),
        );
        return response({ views }, 200, origin);
      }

      let payload;
      try {
        payload = await request.json();
      } catch {
        return response({ error: 'Request body must be valid JSON.' }, 400, origin);
      }

      const { slug, eventId } = payload || {};
      if (
        typeof slug !== 'string' ||
        !/^[a-z0-9][a-z0-9-]{0,119}$/.test(slug) ||
        typeof eventId !== 'string' ||
        !/^[a-f0-9-]{16,80}$/i.test(eventId)
      ) {
        return response({ error: 'A valid article slug and view event ID are required.' }, 400, origin);
      }

      await env.JOURNAL_VIEWS_DB
        .prepare('INSERT OR IGNORE INTO article_view_events (post_slug, event_id) VALUES (?, ?)')
        .bind(slug, eventId)
        .run();
      const result = await env.JOURNAL_VIEWS_DB
        .prepare('SELECT COUNT(*) AS view_count FROM article_view_events WHERE post_slug = ?')
        .bind(slug)
        .first();

      return response({ viewCount: Number(result?.view_count || 0) }, 200, origin);
    } catch (error) {
      console.error('Unable to read or record article views:', error);
      return response({ error: 'Reader counts are temporarily unavailable.' }, 500, origin);
    }
  },
};
