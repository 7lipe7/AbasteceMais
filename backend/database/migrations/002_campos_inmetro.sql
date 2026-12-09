-- Migration 002: Campos adicionais do INMETRO PBEV
-- Adiciona campos da tabela de consumo de veículos leves

-- Campos adicionais na tabela vehicle_models
ALTER TABLE vehicle_models 
ADD COLUMN IF NOT EXISTS inmetr_code VARCHAR(50),
ADD COLUMN IF NOT EXISTS categoria VARCHAR(50),
ADD COLUMN IF NOT EXISTS classificacao_pbe VARCHAR(2),
ADD COLUMN IF NOT EXISTS transmissao VARCHAR(30),
ADD COLUMN IF NOT EXISTS direcao_assistida VARCHAR(1),
ADD COLUMN IF NOT EXISTS ar_condicionado VARCHAR(1);

-- Campos adicionais na tabela vehicle_consumption
-- (consumo_rodovia já existe na migration 001; não duplicar como consumo_estrada)
ALTER TABLE vehicle_consumption
ADD COLUMN IF NOT EXISTS consumo_cidade_ajustado NUMERIC(5, 2),
ADD COLUMN IF NOT EXISTS consumo_rodovia_ajustado NUMERIC(5, 2);

-- Índices para busca
CREATE INDEX IF NOT EXISTS idx_vehicle_models_marca_modelo ON vehicle_models(marca, modelo);
CREATE INDEX IF NOT EXISTS idx_vehicle_models_categoria ON vehicle_models(categoria);
CREATE INDEX IF NOT EXISTS idx_vehicle_models_classificacao ON vehicle_models(classificacao_pbe);
