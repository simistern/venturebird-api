-- VentureBird Schema

-- Users
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  space TEXT NOT NULL,
  webhook_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- VCs (seeded list)
CREATE TABLE IF NOT EXISTS vcs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  twitter_handle TEXT UNIQUE NOT NULL,
  fund_name TEXT,
  focus_areas TEXT[],
  active BOOLEAN DEFAULT true
);

-- Alerts sent
CREATE TABLE IF NOT EXISTS alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  vc_id UUID REFERENCES vcs(id),
  tweet_text TEXT,
  tweet_url TEXT,
  suggested_dm TEXT,
  sent_at TIMESTAMP DEFAULT NOW()
);

-- Space keywords
CREATE TABLE IF NOT EXISTS space_keywords (
  space TEXT PRIMARY KEY,
  keywords TEXT[] NOT NULL
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_alerts_user_id ON alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_alerts_sent_at ON alerts(sent_at);
CREATE INDEX IF NOT EXISTS idx_vcs_active ON vcs(active);
