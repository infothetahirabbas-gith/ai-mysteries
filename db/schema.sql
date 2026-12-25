-- AI + Mysteries PostgreSQL schema (PRD entities).
-- Apply when DATABASE_URL is provisioned. Until then the site runs on the
-- structured content layer in src/lib and the admin dashboard is read only.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE roles (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), name TEXT UNIQUE NOT NULL,
  permissions JSONB NOT NULL DEFAULT '{}');
CREATE TABLE users (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL, role_id UUID REFERENCES roles(id), created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE authors (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL, bio TEXT, user_id UUID REFERENCES users(id));
CREATE TABLE categories (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL, parent_id UUID REFERENCES categories(id), description TEXT,
  owner_intent TEXT, sort_order INT DEFAULT 0);
CREATE TABLE tags (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL);
CREATE TABLE articles (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL, dek TEXT, body JSONB NOT NULL DEFAULT '[]', category_id UUID REFERENCES categories(id),
  author_id UUID REFERENCES authors(id), status TEXT NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft','in_review','fact_check','scheduled','published','archived')),
  seo_title TEXT, seo_description TEXT, published_at TIMESTAMPTZ, updated_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE article_tags (article_id UUID REFERENCES articles(id), tag_id UUID REFERENCES tags(id),
  PRIMARY KEY (article_id, tag_id));
CREATE TABLE investigations (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL, subject TEXT NOT NULL CHECK (subject IN ('AI','Science','Technology','History')),
  central_question TEXT NOT NULL, background TEXT, current_understanding TEXT,
  status TEXT NOT NULL DEFAULT 'Open investigation' CHECK (status IN
    ('Open investigation','Under research','New evidence available','Partially explained',
     'Scientifically explained','Contested','Archived')),
  evidence_label TEXT NOT NULL DEFAULT 'Unresolved' CHECK (evidence_label IN
    ('Verified evidence','Strong supporting evidence','Plausible hypothesis',
     'Disputed interpretation','Speculation','Unresolved')),
  last_verified_at DATE, author_id UUID REFERENCES authors(id), updated_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE claims (id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  investigation_id UUID REFERENCES investigations(id), claim TEXT NOT NULL,
  evidence_label TEXT NOT NULL, notes TEXT);
CREATE TABLE evidence (id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  investigation_id UUID REFERENCES investigations(id), label TEXT NOT NULL, text TEXT NOT NULL,
  source_id UUID);
CREATE TABLE hypotheses (id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  investigation_id UUID REFERENCES investigations(id), name TEXT NOT NULL, explanation TEXT,
  supporting_evidence TEXT, contradictory_evidence TEXT, status TEXT NOT NULL DEFAULT 'Unresolved');
CREATE TABLE sources (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), title TEXT NOT NULL,
  url TEXT, publisher TEXT, accessed_at DATE, reliability TEXT);
CREATE TABLE research_papers (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL, abstract TEXT, venue TEXT, year INT, url TEXT, summary TEXT, limitations TEXT);
CREATE TABLE discoveries (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL, summary TEXT, category_id UUID REFERENCES categories(id),
  discovered_at DATE, status TEXT DEFAULT 'published');
CREATE TABLE timeline_events (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL,
  year_label TEXT NOT NULL, title TEXT NOT NULL, subject TEXT, summary TEXT, sort_year INT);
CREATE TABLE glossary_terms (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug TEXT UNIQUE NOT NULL,
  term TEXT NOT NULL, definition TEXT NOT NULL, detail TEXT,
  level TEXT CHECK (level IN ('Beginner','Intermediate','Advanced')));
CREATE TABLE faqs (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), page_path TEXT NOT NULL,
  question TEXT NOT NULL, answer TEXT NOT NULL, sort_order INT DEFAULT 0);
CREATE TABLE media (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), url TEXT NOT NULL,
  alt_text TEXT NOT NULL, credit TEXT, licence TEXT, uploaded_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE subscriptions (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), email TEXT UNIQUE NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','confirmed','unsubscribed')),
  consent_at TIMESTAMPTZ, created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE audit_logs (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), user_id UUID REFERENCES users(id),
  action TEXT NOT NULL, entity TEXT, entity_id UUID, detail JSONB, created_at TIMESTAMPTZ DEFAULT now());
CREATE INDEX idx_articles_status ON articles(status);
CREATE INDEX idx_investigations_status ON investigations(status);
CREATE INDEX idx_audit_created ON audit_logs(created_at);
