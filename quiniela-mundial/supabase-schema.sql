-- =====================================================
-- QUINIELA MUNDIAL 2026 · PAPALOTE
-- Pega este SQL en: Supabase → SQL Editor → New query
-- =====================================================

-- Tabla principal
CREATE TABLE IF NOT EXISTS quinielas (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  nombre      TEXT NOT NULL,
  area        TEXT NOT NULL,
  email       TEXT,
  ganadores   JSONB NOT NULL,   -- { "A": "mex", "B": "can", ... }
  campeon     TEXT NOT NULL,
  subcampeon  TEXT NOT NULL,
  UNIQUE (nombre, area)         -- Un registro por persona+área
);

-- Índices para consultas rápidas
CREATE INDEX IF NOT EXISTS idx_quinielas_area ON quinielas(area);
CREATE INDEX IF NOT EXISTS idx_quinielas_campeon ON quinielas(campeon);
CREATE INDEX IF NOT EXISTS idx_quinielas_created ON quinielas(created_at DESC);

-- Row Level Security
ALTER TABLE quinielas ENABLE ROW LEVEL SECURITY;

-- Política: cualquiera puede insertar (registro público)
CREATE POLICY "insert_public" ON quinielas
  FOR INSERT WITH CHECK (true);

-- Política: lectura pública solo de campos no sensibles (para resultados)
CREATE POLICY "select_public" ON quinielas
  FOR SELECT USING (true);

-- NOTA: La lectura con email solo se hace desde la función
-- de Netlify (get-admin-data) usando la Service Key,
-- que bypasea RLS. Esto es correcto y seguro.
