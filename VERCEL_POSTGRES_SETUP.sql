CREATE TABLE IF NOT EXISTS genesis_aide_applications (
  id BIGSERIAL PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  status TEXT NOT NULL DEFAULT 'pending',
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  city TEXT NOT NULL,
  business_name TEXT NOT NULL,
  siret TEXT,
  creation_date TEXT,
  sector TEXT NOT NULL,
  activity TEXT NOT NULL,
  stage TEXT NOT NULL,
  needs_json TEXT NOT NULL,
  story TEXT NOT NULL,
  assets_json TEXT NOT NULL,
  message TEXT,
  ip_address TEXT,
  user_agent TEXT,
  review_notes TEXT
);

CREATE INDEX IF NOT EXISTS genesis_aide_applications_created_at_idx
  ON genesis_aide_applications (created_at DESC);

CREATE INDEX IF NOT EXISTS genesis_aide_applications_email_idx
  ON genesis_aide_applications (email);

CREATE INDEX IF NOT EXISTS genesis_aide_applications_status_idx
  ON genesis_aide_applications (status);
