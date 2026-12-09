CREATE TABLE vehicle_models (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brand VARCHAR(100) NOT NULL,      -- ex: Honda
  model VARCHAR(100) NOT NULL,      -- ex: Civic
  year INTEGER NOT NULL,            -- ex: 2020
  fuel_type VARCHAR(20),            -- 'flex', 'gasolina', 'etanol', 'diesel'
  inmetr_code VARCHAR(50),          -- código do INMETRO/PBEV
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);