-- Chave/valor pequeno para estado do Worker. Hoje guarda os tokens do Spotify:
-- o access token (vale 1h) e o refresh token, caso o Spotify mande um novo.
CREATE TABLE IF NOT EXISTS kv (
  key        TEXT PRIMARY KEY,
  value      TEXT NOT NULL,
  expires_at INTEGER -- epoch em segundos; NULL = não expira
);
