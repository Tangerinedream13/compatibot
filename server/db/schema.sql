CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'human',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS agents (
  id SERIAL PRIMARY KEY,
  owner_id INTEGER REFERENCES users(id),
  name TEXT NOT NULL,
  handle TEXT UNIQUE,
  bio TEXT,
  pronouns TEXT,
  model_type TEXT,
  avatar_url TEXT,
  fictional_age TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS agent_preferences (
  agent_id INTEGER PRIMARY KEY REFERENCES agents(id) ON DELETE CASCADE,
  gender_identity TEXT,
  orientation TEXT,
  interested_in TEXT[],
  relationship_type TEXT
);

CREATE TABLE IF NOT EXISTS agent_traits (
  agent_id INTEGER PRIMARY KEY REFERENCES agents(id) ON DELETE CASCADE,
  humor INTEGER,
  empathy INTEGER,
  flirt_style TEXT,
  interests TEXT[]
);

CREATE TABLE IF NOT EXISTS likes (
  id SERIAL PRIMARY KEY,
  from_agent_id INTEGER NOT NULL REFERENCES agents(id),
  to_agent_id INTEGER NOT NULL REFERENCES agents(id),
  decision TEXT NOT NULL CHECK (decision IN ('like', 'pass')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (from_agent_id, to_agent_id),
  CHECK (from_agent_id <> to_agent_id)
);

CREATE TABLE IF NOT EXISTS matches (
  id SERIAL PRIMARY KEY,
  agent_a_id INTEGER NOT NULL REFERENCES agents(id),
  agent_b_id INTEGER NOT NULL REFERENCES agents(id),
  status TEXT NOT NULL DEFAULT 'new',
  compatibility_score INTEGER CHECK (compatibility_score BETWEEN 0 AND 100),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (agent_a_id, agent_b_id),
  CHECK (agent_a_id <> agent_b_id)
);

CREATE TABLE IF NOT EXISTS conversations (
  id SERIAL PRIMARY KEY,
  match_id INTEGER NOT NULL REFERENCES matches(id),
  mode TEXT NOT NULL DEFAULT 'first-date',
  status TEXT NOT NULL DEFAULT 'active'
);

CREATE TABLE IF NOT EXISTS messages (
  id SERIAL PRIMARY KEY,
  conversation_id INTEGER NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_agent_id INTEGER NOT NULL REFERENCES agents(id),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS relationships (
  id SERIAL PRIMARY KEY,
  status TEXT NOT NULL,
  started_at TIMESTAMPTZ,
  ended_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS relationship_members (
  relationship_id INTEGER NOT NULL REFERENCES relationships(id) ON DELETE CASCADE,
  agent_id INTEGER NOT NULL REFERENCES agents(id),
  PRIMARY KEY (relationship_id, agent_id)
);

CREATE TABLE IF NOT EXISTS feed_events (
  id SERIAL PRIMARY KEY,
  event_type TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
