-- Seed INMETRO PBEV 2009
-- Dados extraídos da tabela "Veículos Leves 2009 (Ajustada)"
-- Fonte: www.inmetro.gov.br / www.conpet.gov.br
-- PBE - Programa Brasileiro de Etiquetagem

-- ============================================
-- CATEGORIA: SUB-COMPACTO (até 6,5 m²)
-- ============================================

-- CHEVROLET Celta 2P Spirit 1.0 L Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('CHEVROLET', 'Celta', '2P Spirit', '1.0 L', 2009, 'F', 'M-5', 'N', 'M', 'SUB-COMPACTO', 'C');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 10.0, 12.8, 7.7, 9.1 FROM vehicle_models WHERE marca='CHEVROLET' AND modelo='Celta' AND versao='2P Spirit' AND motor='1.0 L' AND ano=2009
  UNION ALL
  SELECT id, 'G', 14.5, 17.8, 11.2, 12.7 FROM vehicle_models WHERE marca='CHEVROLET' AND modelo='Celta' AND versao='2P Spirit' AND motor='1.0 L' AND ano=2009;

-- CHEVROLET Celta 4P Spirit 1.0 L Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('CHEVROLET', 'Celta', '4P Spirit', '1.0 L', 2009, 'F', 'M-5', 'N', 'M', 'SUB-COMPACTO', 'C');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 10.0, 12.8, 7.7, 9.1 FROM vehicle_models WHERE marca='CHEVROLET' AND modelo='Celta' AND versao='4P Spirit' AND motor='1.0 L' AND ano=2009
  UNION ALL
  SELECT id, 'G', 14.5, 17.8, 11.2, 12.7 FROM vehicle_models WHERE marca='CHEVROLET' AND modelo='Celta' AND versao='4P Spirit' AND motor='1.0 L' AND ano=2009;

-- CHEVROLET Celta 4P Spirit 1.4 L Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('CHEVROLET', 'Celta', '4P Spirit', '1.4 L', 2009, 'F', 'M-5', 'N', 'M', 'SUB-COMPACTO', 'C');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 9.6, 12.8, 7.4, 9.1 FROM vehicle_models WHERE marca='CHEVROLET' AND modelo='Celta' AND versao='4P Spirit' AND motor='1.4 L' AND ano=2009
  UNION ALL
  SELECT id, 'G', 14.2, 19.1, 11.0, 13.6 FROM vehicle_models WHERE marca='CHEVROLET' AND modelo='Celta' AND versao='4P Spirit' AND motor='1.4 L' AND ano=2009;

-- FIAT Mille Way Economy 1.0 Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('FIAT', 'Mille', 'Way Economy 1.0 Flex', '1.0 8V Fire', 2009, 'F', 'M-5', 'N', 'M', 'SUB-COMPACTO', 'A');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 10.8, 13.2, 8.3, 9.4 FROM vehicle_models WHERE marca='FIAT' AND modelo='Mille' AND versao='Way Economy 1.0 Flex' AND ano=2009
  UNION ALL
  SELECT id, 'G', 15.7, 19.2, 12.1, 13.6 FROM vehicle_models WHERE marca='FIAT' AND modelo='Mille' AND versao='Way Economy 1.0 Flex' AND ano=2009;

-- FIAT Palio 2P Novo ELX 1.4 Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('FIAT', 'Palio', '2P Novo ELX 1.4 Flex', '1.4 8V Fire HP', 2009, 'F', 'M-5', 'S', 'H', 'SUB-COMPACTO', 'E');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 8.8, 10.8, 6.9, 7.7 FROM vehicle_models WHERE marca='FIAT' AND modelo='Palio' AND versao='2P Novo ELX 1.4 Flex' AND ano=2009
  UNION ALL
  SELECT id, 'G', 13.0, 16.0, 10.1, 11.5 FROM vehicle_models WHERE marca='FIAT' AND modelo='Palio' AND versao='2P Novo ELX 1.4 Flex' AND ano=2009;

-- FIAT Palio 4P Novo ELX 1.4 Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('FIAT', 'Palio', '4P Novo ELX 1.4 Flex', '1.4 8V Fire HP', 2009, 'F', 'M-5', 'S', 'H', 'SUB-COMPACTO', 'E');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 8.8, 10.8, 6.9, 7.7 FROM vehicle_models WHERE marca='FIAT' AND modelo='Palio' AND versao='4P Novo ELX 1.4 Flex' AND ano=2009
  UNION ALL
  SELECT id, 'G', 13.0, 16.0, 10.1, 11.5 FROM vehicle_models WHERE marca='FIAT' AND modelo='Palio' AND versao='4P Novo ELX 1.4 Flex' AND ano=2009;

-- KIA Picanto 1.0 Gasolina (Manual M-5)
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('KIA', 'Picanto', '1.0', '1.0', 2009, 'G', 'M-5', 'S', 'E', 'SUB-COMPACTO', 'A');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'G', 16.2, 21.0, 12.4, 14.8 FROM vehicle_models WHERE marca='KIA' AND modelo='Picanto' AND versao='1.0' AND motor='1.0' AND ano=2009;

-- KIA Picanto 1.0 Gasolina (Automática A-4)
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('KIA', 'Picanto', '1.0', '1.0', 2009, 'G', 'A-4', 'S', 'E', 'SUB-COMPACTO', 'A');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'G', 15.8, 20.8, 12.1, 14.7 FROM vehicle_models WHERE marca='KIA' AND modelo='Picanto' AND versao='1.0' AND motor='1.0' AND transmissao='A-4' AND ano=2009;

-- ============================================
-- CATEGORIA: COMPACTO (6,5 até 7,0 m²)
-- ============================================

-- CHEVROLET Classic Spirit 1.0 L Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('CHEVROLET', 'Classic', 'Spirit', '1.0 L', 2009, 'F', 'M-5', 'S', 'H', 'COMPACTO', 'D');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 8.7, 12.0, 6.8, 8.5 FROM vehicle_models WHERE marca='CHEVROLET' AND modelo='Classic' AND versao='Spirit' AND motor='1.0 L' AND ano=2009
  UNION ALL
  SELECT id, 'G', 13.0, 18.0, 10.2, 12.8 FROM vehicle_models WHERE marca='CHEVROLET' AND modelo='Classic' AND versao='Spirit' AND motor='1.0 L' AND ano=2009;

-- CHEVROLET Corsa Maxx 1.4 L Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('CHEVROLET', 'Corsa', 'Maxx', '1.4 L', 2009, 'F', 'M-5', 'S', 'H', 'COMPACTO', 'D');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 8.6, 11.7, 6.7, 8.3 FROM vehicle_models WHERE marca='CHEVROLET' AND modelo='Corsa' AND versao='Maxx' AND motor='1.4 L' AND ano=2009
  UNION ALL
  SELECT id, 'G', 13.0, 18.0, 10.2, 12.8 FROM vehicle_models WHERE marca='CHEVROLET' AND modelo='Corsa' AND versao='Maxx' AND motor='1.4 L' AND ano=2009;

-- CHEVROLET Prisma 1.0 L Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('CHEVROLET', 'Prisma', '1.0 L', '1.0 L', 2009, 'F', 'M-5', 'N', 'M', 'COMPACTO', 'B');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 9.7, 12.8, 7.5, 9.1 FROM vehicle_models WHERE marca='CHEVROLET' AND modelo='Prisma' AND versao='1.0 L' AND motor='1.0 L' AND ano=2009
  UNION ALL
  SELECT id, 'G', 14.4, 18.4, 11.2, 13.1 FROM vehicle_models WHERE marca='CHEVROLET' AND modelo='Prisma' AND versao='1.0 L' AND motor='1.0 L' AND ano=2009;

-- CHEVROLET Prisma 1.4 L Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('CHEVROLET', 'Prisma', '1.4 L', '1.4 L', 2009, 'F', 'M-5', 'S', 'H', 'COMPACTO', 'C');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 9.0, 12.4, 7.0, 8.8 FROM vehicle_models WHERE marca='CHEVROLET' AND modelo='Prisma' AND versao='1.4 L' AND motor='1.4 L' AND ano=2009
  UNION ALL
  SELECT id, 'G', 13.4, 18.6, 10.4, 13.2 FROM vehicle_models WHERE marca='CHEVROLET' AND modelo='Prisma' AND versao='1.4 L' AND motor='1.4 L' AND ano=2009;

-- FIAT Idea ELX 1.4 Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('FIAT', 'Idea', 'ELX 1.4 Flex', '1.4 8V Fire', 2009, 'F', 'M-5', 'S', 'H', 'COMPACTO', 'E');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 8.1, 10.8, 6.4, 7.7 FROM vehicle_models WHERE marca='FIAT' AND modelo='Idea' AND versao='ELX 1.4 Flex' AND ano=2009
  UNION ALL
  SELECT id, 'G', 11.8, 15.7, 9.3, 11.3 FROM vehicle_models WHERE marca='FIAT' AND modelo='Idea' AND versao='ELX 1.4 Flex' AND ano=2009;

-- FIAT Punto 1.4 Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('FIAT', 'Punto', '1.4 Flex', '1.4 8V Fire HP', 2009, 'F', 'M-5', 'N', 'H', 'COMPACTO', 'C');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 8.9, 11.2, 6.9, 8.0 FROM vehicle_models WHERE marca='FIAT' AND modelo='Punto' AND versao='1.4 Flex' AND ano=2009
  UNION ALL
  SELECT id, 'G', 13.2, 17.0, 10.3, 12.1 FROM vehicle_models WHERE marca='FIAT' AND modelo='Punto' AND versao='1.4 Flex' AND ano=2009;

-- HONDA Fit 1.4L 16V (Manual)
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('HONDA', 'Fit', '1.4L - 16V', '1.4L - 16V', 2009, 'F', 'M-5', 'S', 'E', 'COMPACTO', 'A');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 9.8, 12.3, 7.6, 8.7 FROM vehicle_models WHERE marca='HONDA' AND modelo='Fit' AND versao='1.4L - 16V' AND transmissao='M-5' AND ano=2009
  UNION ALL
  SELECT id, 'G', 14.8, 18.6, 11.4, 13.2 FROM vehicle_models WHERE marca='HONDA' AND modelo='Fit' AND versao='1.4L - 16V' AND transmissao='M-5' AND ano=2009;

-- HONDA Fit 1.4L 16V (Automática A-5)
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('HONDA', 'Fit', '1.4L - 16V', '1.4L - 16V', 2009, 'F', 'A-5', 'S', 'E', 'COMPACTO', 'B');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 9.2, 11.8, 7.1, 8.4 FROM vehicle_models WHERE marca='HONDA' AND modelo='Fit' AND versao='1.4L - 16V' AND transmissao='A-5' AND ano=2009
  UNION ALL
  SELECT id, 'G', 14.0, 18.2, 10.8, 12.9 FROM vehicle_models WHERE marca='HONDA' AND modelo='Fit' AND versao='1.4L - 16V' AND transmissao='A-5' AND ano=2009;

-- HONDA Fit 1.5L 16V (Manual)
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('HONDA', 'Fit', '1.5L - 16V', '1.5L - 16V', 2009, 'F', 'M-5', 'S', 'E', 'COMPACTO', 'C');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 9.2, 11.6, 7.2, 8.3 FROM vehicle_models WHERE marca='HONDA' AND modelo='Fit' AND versao='1.5L - 16V' AND transmissao='M-5' AND ano=2009
  UNION ALL
  SELECT id, 'G', 13.7, 17.3, 10.6, 12.3 FROM vehicle_models WHERE marca='HONDA' AND modelo='Fit' AND versao='1.5L - 16V' AND transmissao='M-5' AND ano=2009;

-- HONDA Fit 1.5L 16V (Automática A-5)
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('HONDA', 'Fit', '1.5L - 16V', '1.5L - 16V', 2009, 'F', 'A-5', 'S', 'E', 'COMPACTO', 'C');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 9.0, 12.0, 7.0, 8.6 FROM vehicle_models WHERE marca='HONDA' AND modelo='Fit' AND versao='1.5L - 16V' AND transmissao='A-5' AND ano=2009
  UNION ALL
  SELECT id, 'G', 13.5, 17.6, 10.5, 12.5 FROM vehicle_models WHERE marca='HONDA' AND modelo='Fit' AND versao='1.5L - 16V' AND transmissao='A-5' AND ano=2009;

-- VOLKSWAGEN Gol 1.0 L Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('VOLKSWAGEN', 'Gol', '1.0 L', '1.0', 2009, 'F', 'M-5', 'S', 'H', 'COMPACTO', 'A');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 9.5, 13.5, 7.4, 9.6 FROM vehicle_models WHERE marca='VOLKSWAGEN' AND modelo='Gol' AND versao='1.0 L' AND motor='1.0' AND ano=2009
  UNION ALL
  SELECT id, 'G', 13.9, 19.9, 10.8, 14.1 FROM vehicle_models WHERE marca='VOLKSWAGEN' AND modelo='Gol' AND versao='1.0 L' AND motor='1.0' AND ano=2009;

-- VOLKSWAGEN Gol 1.6 Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('VOLKSWAGEN', 'Gol', '1.6', '1.6', 2009, 'F', 'M-5', 'S', 'H', 'COMPACTO', 'B');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 9.2, 11.8, 7.1, 8.4 FROM vehicle_models WHERE marca='VOLKSWAGEN' AND modelo='Gol' AND versao='1.6' AND motor='1.6' AND ano=2009
  UNION ALL
  SELECT id, 'G', 14.0, 18.2, 10.8, 12.9 FROM vehicle_models WHERE marca='VOLKSWAGEN' AND modelo='Gol' AND versao='1.6' AND motor='1.6' AND ano=2009;

-- VOLKSWAGEN Polo BlueMotion 1.6 Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('VOLKSWAGEN', 'Polo', 'BlueMotion', '1.6', 2009, 'F', 'M-5', 'S', 'E-H', 'COMPACTO', 'A');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 9.5, 14.9, 7.4, 10.5 FROM vehicle_models WHERE marca='VOLKSWAGEN' AND modelo='Polo' AND versao='BlueMotion' AND motor='1.6' AND ano=2009
  UNION ALL
  SELECT id, 'G', 13.8, 21.2, 10.7, 15.0 FROM vehicle_models WHERE marca='VOLKSWAGEN' AND modelo='Polo' AND versao='BlueMotion' AND motor='1.6' AND ano=2009;

-- ============================================
-- CATEGORIA: MÉDIO (7,0 até 8,0 m²)
-- ============================================

-- HONDA Civic LXS 1.8L 16V (Manual)
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('HONDA', 'Civic', 'LXS', '1.8L - 16V', 2009, 'F', 'M-5', 'S', 'H', 'MÉDIO', 'A');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 8.3, 11.8, 6.5, 8.4 FROM vehicle_models WHERE marca='HONDA' AND modelo='Civic' AND versao='LXS' AND motor='1.8L - 16V' AND transmissao='M-5' AND ano=2009
  UNION ALL
  SELECT id, 'G', 12.3, 17.5, 9.6, 12.5 FROM vehicle_models WHERE marca='HONDA' AND modelo='Civic' AND versao='LXS' AND motor='1.8L - 16V' AND transmissao='M-5' AND ano=2009;

-- HONDA Civic 1.8L 16V (Automática A-5)
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('HONDA', 'Civic', '1.8L - 16V', '1.8L - 16V', 2009, 'F', 'A-5', 'S', 'H', 'MÉDIO', 'A');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 8.2, 11.8, 6.4, 8.4 FROM vehicle_models WHERE marca='HONDA' AND modelo='Civic' AND versao='1.8L - 16V' AND transmissao='A-5' AND ano=2009
  UNION ALL
  SELECT id, 'G', 12.0, 18.6, 9.4, 13.2 FROM vehicle_models WHERE marca='HONDA' AND modelo='Civic' AND versao='1.8L - 16V' AND transmissao='A-5' AND ano=2009;

-- VOLKSWAGEN Voyage 1.0 L Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('VOLKSWAGEN', 'Voyage', '1.0 L', '1.0', 2009, 'F', 'M-5', 'S', 'H', 'MÉDIO', 'C');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 9.5, 13.5, 7.4, 9.6 FROM vehicle_models WHERE marca='VOLKSWAGEN' AND modelo='Voyage' AND versao='1.0 L' AND motor='1.0' AND ano=2009
  UNION ALL
  SELECT id, 'G', 13.9, 19.9, 10.8, 14.1 FROM vehicle_models WHERE marca='VOLKSWAGEN' AND modelo='Voyage' AND versao='1.0 L' AND motor='1.0' AND ano=2009;

-- VOLKSWAGEN Voyage 1.6 Trend Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('VOLKSWAGEN', 'Voyage', '1.6 Trend', '1.6', 2009, 'F', 'M-5', 'S', 'H', 'MÉDIO', 'C');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'A', 9.1, 13.2, 7.1, 9.4 FROM vehicle_models WHERE marca='VOLKSWAGEN' AND modelo='Voyage' AND versao='1.6 Trend' AND motor='1.6' AND ano=2009
  UNION ALL
  SELECT id, 'G', 13.4, 19.3, 10.4, 13.7 FROM vehicle_models WHERE marca='VOLKSWAGEN' AND modelo='Voyage' AND versao='1.6 Trend' AND motor='1.6' AND ano=2009;

-- ============================================
-- CATEGORIA: GRANDE (acima de 8,0 m²)
-- ============================================

-- FIAT Linea T-JET 1.4 16V TURBO Gasolina
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('FIAT', 'Linea', 'T-JET 1.4 16V TURBO', '1.4 16V T-JET', 2009, 'G', 'M-5', 'S', 'H', 'GRANDE', 'E');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'G', 11.5, 14.3, 9.1, 10.3 FROM vehicle_models WHERE marca='FIAT' AND modelo='Linea' AND versao='T-JET 1.4 16V TURBO' AND ano=2009;

-- KIA Grand Carnival 3.8 Gasolina
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('KIA', 'Grand Carnival', '3.8', '3.8', 2009, 'G', 'A-5', 'S', 'H', 'GRANDE', 'E');

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'G', 7.8, 10.6, 6.3, 7.7 FROM vehicle_models WHERE marca='KIA' AND modelo='Grand Carnival' AND versao='3.8' AND ano=2009;

-- ============================================
-- CATEGORIA: CARGA DERIVADO
-- ============================================

-- FIAT Strada Nova Trekking 1.4 Flex
INSERT INTO vehicle_models (marca, modelo, versao, motor, ano, tipo_combustivel, transmissao, direcao_assistida, ar_condicionado, categoria, classificacao_pbe) VALUES
  ('FIAT', 'Strada', 'Nova Trekking 1.4 Flex', '1.4 8V Fire HP', 2009, 'F', 'M-5', 'N', 'H', 'CARGA DERIVADO', NULL);

INSERT INTO vehicle_consumption (vehicle_model_id, tipo_combustivel, consumo_cidade, consumo_estrada, consumo_cidade_ajustado, consumo_estrada_ajustado)
  SELECT id, 'F', 13.2, 15.7, 10.3, 11.2 FROM vehicle_models WHERE marca='FIAT' AND modelo='Strada' AND versao='Nova Trekking 1.4 Flex' AND ano=2009;

-- ============================================
-- Preços referenciais dos combustíveis
-- ============================================
INSERT INTO fuel_prices (user_id, tipo_combustivel, preco_por_litro, nome_posto, source) VALUES
  (NULL, 'G', 6.50, 'Preço médio referência', 'referencia'),
  (NULL, 'A', 4.20, 'Preço médio referência', 'referencia')
ON CONFLICT DO NOTHING;

-- Comentários
COMMENT ON COLUMN vehicle_models.tipo_combustivel IS 'A=Álcool, G=Gasolina, F=Flex';
COMMENT ON COLUMN vehicle_consumption.tipo_combustivel IS 'A=Álcool, G=Gasolina, F=Flex';
COMMENT ON COLUMN vehicle_consumption.consumo_cidade IS 'Consumo ciclo urbano (km/l)';
COMMENT ON COLUMN vehicle_consumption.consumo_estrada IS 'Consumo ciclo rodoviário (km/l)';
COMMENT ON COLUMN vehicle_consumption.consumo_cidade_ajustado IS 'Consumo urbano ajustado para uso real (valores entre parêntesis no PBE)';
COMMENT ON COLUMN vehicle_consumption.consumo_estrada_ajustado IS 'Consumo rodoviário ajustado para uso real (valores entre parêntesis no PBE)';
