CREATE TABLE IF NOT EXISTS article_view_events (
  post_slug TEXT NOT NULL,
  event_id TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (post_slug, event_id)
);
