-- Base de datos D1 del contador de visitas y del libro de visitas
CREATE TABLE IF NOT EXISTS contador (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  visitas INTEGER NOT NULL DEFAULT 0
);
INSERT OR IGNORE INTO contador (id, visitas) VALUES (1, 0);

CREATE TABLE IF NOT EXISTS firmas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  texto TEXT NOT NULL,
  fecha TEXT NOT NULL,
  t INTEGER NOT NULL,  -- momento de la firma (segundos), para el límite de una firma por minuto
  h TEXT NOT NULL      -- huella anónima del visitante (hash), nunca la IP
);
CREATE INDEX IF NOT EXISTS idx_firmas_huella ON firmas (h, t);
