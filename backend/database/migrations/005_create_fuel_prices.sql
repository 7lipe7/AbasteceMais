CREATE TABLE fuel_prices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL, -- NULL se for preço oficial/global
  fuel_type VARCHAR(20) NOT NULL,   -- 'gasolina', 'etanol', 'diesel'
  price_per_liter DECIMAL(10,2) NOT NULL,
  recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  source VARCHAR(50) DEFAULT 'user' -- 'user', 'inmetr', 'api'
);