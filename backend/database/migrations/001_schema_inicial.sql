-- Schema inicial do AbasteceMais
-- Separa dados oficiais (INMETRO) dos dados pessoais do usuário

-- Habilita extensão para gerar UUIDs automaticamente
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Tabela de usuários
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  senha_hash VARCHAR(255) NOT NULL,
  criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  atualizado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de modelos de veículos oficiais (INMETRO PBEV)
CREATE TABLE IF NOT EXISTS vehicle_models (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  marca VARCHAR(100) NOT NULL,
  modelo VARCHAR(100) NOT NULL,
  versao VARCHAR(100),
  motor VARCHAR(100),
  ano INTEGER NOT NULL,
  tipo_combustivel VARCHAR(50) NOT NULL, -- gasolina, etanol, flex, etc.
  criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de consumo por combustível de cada modelo oficial
CREATE TABLE IF NOT EXISTS vehicle_consumption (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_model_id UUID NOT NULL REFERENCES vehicle_models(id) ON DELETE CASCADE,
  tipo_combustivel VARCHAR(50) NOT NULL, -- gasolina, etanol
  consumo_cidade NUMERIC(5, 2), -- km/L urbano
  consumo_rodovia NUMERIC(5, 2), -- km/L rodoviário
  consumo_combinado NUMERIC(5, 2), -- km/L combinado
  criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de veículos cadastrados por cada usuário (garagem pessoal)
CREATE TABLE IF NOT EXISTS user_vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  vehicle_model_id UUID NOT NULL REFERENCES vehicle_models(id),
  apelido VARCHAR(100), -- apelido do veículo (ex: "Meu Civic")
  placa VARCHAR(20),
  eh_padrao BOOLEAN DEFAULT FALSE,
  criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  atualizado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de preços dos combustíveis
CREATE TABLE IF NOT EXISTS fuel_prices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL, -- NULL = preço global do sistema
  tipo_combustivel VARCHAR(50) NOT NULL, -- gasolina, etanol, diesel, etc.
  preco_por_litro NUMERIC(10, 4) NOT NULL,
  nome_posto VARCHAR(200),
  registrado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de viagens (planejamento e histórico)
CREATE TABLE IF NOT EXISTS trips (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  vehicle_id UUID NOT NULL REFERENCES user_vehicles(id),
  origem VARCHAR(255) NOT NULL,
  destino VARCHAR(255) NOT NULL,
  distancia_km NUMERIC(10, 2) NOT NULL,
  tipo_combustivel VARCHAR(50) NOT NULL,
  preco_por_litro NUMERIC(10, 4) NOT NULL,
  consumo_km_por_litro NUMERIC(5, 2) NOT NULL,
  litros_necessarios NUMERIC(10, 4) NOT NULL,
  custo_estimado NUMERIC(10, 2) NOT NULL,
  tipo_rota VARCHAR(20) DEFAULT 'combinado', -- cidade, rodovia, combinado
  criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_user_vehicles_user_id ON user_vehicles(user_id);
CREATE INDEX IF NOT EXISTS idx_vehicle_consumption_model_id ON vehicle_consumption(vehicle_model_id);
CREATE INDEX IF NOT EXISTS idx_fuel_prices_tipo_combustivel ON fuel_prices(tipo_combustivel);
CREATE INDEX IF NOT EXISTS idx_trips_user_id ON trips(user_id);
CREATE INDEX IF NOT EXISTS idx_trips_criado_em ON trips(criado_em);

-- Comentários nas tabelas
COMMENT ON TABLE users IS 'Usuários do sistema (autenticação e perfil)';
COMMENT ON TABLE vehicle_models IS 'Modelos oficiais de veículos (base INMETRO PBEV)';
COMMENT ON TABLE vehicle_consumption IS 'Consumo por combustível de cada modelo oficial';
COMMENT ON TABLE user_vehicles IS 'Veículos cadastrados na garagem pessoal de cada usuário';
COMMENT ON TABLE fuel_prices IS 'Preços dos combustíveis (globais ou por usuário)';
COMMENT ON TABLE trips IS 'Planejamento e histórico de viagens realizadas';
