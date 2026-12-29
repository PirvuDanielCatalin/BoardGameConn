CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  starts_at TEXT NOT NULL,
  ends_at TEXT NOT NULL,
  time_zone TEXT NOT NULL,
  location_name TEXT NOT NULL,
  location_address TEXT NOT NULL DEFAULT '',
  calcom_booking_uid TEXT,
  calcom_booking_id TEXT,
  calendar_url TEXT,
  calendar_status TEXT NOT NULL DEFAULT 'skipped',
  calendar_error TEXT,
  is_public INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'active',
  locale TEXT NOT NULL DEFAULT 'ro',
  organizer_id TEXT,
  organizer_key_hash TEXT,
  organizer_name TEXT NOT NULL,
  organizer_email TEXT,
  send_invites INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  cancelled_at TEXT
);

CREATE TABLE IF NOT EXISTS event_games (
  event_id TEXT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  position INTEGER NOT NULL,
  PRIMARY KEY (event_id, slug)
);

CREATE TABLE IF NOT EXISTS participants (
  id TEXT PRIMARY KEY,
  event_id TEXT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  email_status TEXT NOT NULL DEFAULT 'pending',
  email_provider TEXT,
  email_error TEXT,
  email_sent_at TEXT,
  position INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_events_starts_at ON events(starts_at);
CREATE INDEX IF NOT EXISTS idx_events_organizer_id ON events(organizer_id);
CREATE INDEX IF NOT EXISTS idx_events_organizer_key ON events(organizer_key_hash);
CREATE INDEX IF NOT EXISTS idx_participants_event ON participants(event_id, position);
CREATE INDEX IF NOT EXISTS idx_event_games_event ON event_games(event_id, position);
