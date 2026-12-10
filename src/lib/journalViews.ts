export type JournalViewCounts = Record<string, number>;

const API_BASE_URL = import.meta.env.VITE_JOURNAL_VIEWS_API_URL?.trim();

function getApiUrl(): string {
  if (!API_BASE_URL) {
    throw new Error('VITE_JOURNAL_VIEWS_API_URL is not configured.');
  }
  return `${API_BASE_URL.replace(/\/+$/, '')}/api/journal/views`;
}

async function readResponse(response: Response): Promise<unknown> {
  if (!response.ok) {
    throw new Error(`The article readership service returned HTTP ${response.status}.`);
  }
  return response.json() as Promise<unknown>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export async function fetchJournalViewCounts(): Promise<JournalViewCounts> {
  const payload = await readResponse(
    await fetch(getApiUrl(), { cache: 'no-store', credentials: 'omit' }),
  );
  if (!isRecord(payload) || !isRecord(payload.views)) {
    throw new Error('The article readership service returned an invalid response.');
  }

  const counts: JournalViewCounts = {};
  for (const [slug, count] of Object.entries(payload.views)) {
    if (Number.isSafeInteger(count) && typeof count === 'number' && count >= 0) {
      counts[slug] = count;
    } else {
      throw new Error('The article readership service returned an invalid view count.');
    }
  }
  return counts;
}

export async function recordJournalView(slug: string, eventId: string): Promise<number> {
  const payload = await readResponse(
    await fetch(getApiUrl(), {
      method: 'POST',
      cache: 'no-store',
      credentials: 'omit',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, eventId }),
    }),
  );
  if (!isRecord(payload) || !Number.isSafeInteger(payload.viewCount) || typeof payload.viewCount !== 'number' || payload.viewCount < 0) {
    throw new Error('The article readership service returned an invalid view count.');
  }
  return payload.viewCount;
}
