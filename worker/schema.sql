CREATE TABLE IF NOT EXISTS videos (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  category TEXT DEFAULT 'inne',
  object_key TEXT NOT NULL UNIQUE,
  thumbnail_key TEXT,
  size_bytes INTEGER NOT NULL,
  width INTEGER,
  height INTEGER,
  fps REAL,
  codec TEXT,
  published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_videos_published_created
ON videos(published, created_at DESC);