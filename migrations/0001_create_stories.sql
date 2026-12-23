-- Stories. Deliberately holds no profile, no prompt and no child's name:
-- the browser keeps those, and stories use the placeholder {{child}}.
CREATE TABLE stories (
  id          TEXT PRIMARY KEY,
  title       TEXT NOT NULL,
  mode        TEXT NOT NULL CHECK (mode IN ('social', 'adventure', 'bedtime')),
  script_json TEXT NOT NULL,                       -- the story as a list of {speaker, text} lines
  status      TEXT NOT NULL DEFAULT 'draft'
              CHECK (status IN ('draft', 'approved')),
  favorite    INTEGER NOT NULL DEFAULT 0 CHECK (favorite IN (0, 1)),
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  approved_at TEXT,
  -- An approved story must have an approval time, and a draft must not.
  CHECK ((status = 'approved') = (approved_at IS NOT NULL))
);

CREATE INDEX stories_status_idx ON stories (status, created_at);
