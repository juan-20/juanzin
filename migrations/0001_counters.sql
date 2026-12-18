-- Contador de visitas do widget da sidebar (só visual; analytics de verdade é o PostHog).
CREATE TABLE IF NOT EXISTS counters (
  name  TEXT PRIMARY KEY,
  value INTEGER NOT NULL DEFAULT 0
);

INSERT OR IGNORE INTO counters (name, value) VALUES ('site', 0);
