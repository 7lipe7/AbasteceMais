# AbasteceMais

Aplicativo web instalável (PWA) para gestão de veículos, comparação de combustíveis e planejamento de viagens. Desenvolvido para ajudar motoristas a economizar no abastecimento e planejar trajetos com estimativa de custos.

## Visão Geral

O **AbasteceMais** é um sistema Full Stack modular que permite:
- Comparar preços de gasolina, etanol e outros combustíveis
- Calcular o custo por quilômetro baseado no consumo real do veículo
- Cadastrar e gerenciar veículos na "Minha Garagem"
- Planejar viagens com origem, destino, distância e custo estimado
- Acompanhar histórico de viagens e relatórios de gastos

## Módulos do Sistema

| Módulo | Funcionalidades |
|--------|----------------|
| **Autenticação** | Cadastro, login, recuperação de senha, perfil |
| **Garagem** | Cadastro de veículos a partir da base INMETRO |
| **Combustível** | Comparação de preços e cálculo de consumo |
| **Viagens** | Planejamento de rotas, distância e custo estimado |
| **Histórico** | Viagens realizadas, gastos e consumo acumulado |
| **Administração** | Atualização da base de veículos e preços |

## Stack Tecnológica

- **Front-end:** React + Vite + TypeScript + CSS
- **Back-end:** Node.js + Express + TypeScript
- **Banco de dados:** PostgreSQL
- **Autenticação:** JWT
- **Mapas e rotas:** Google Maps Routes API
- **Dados de veículos:** INMETRO PBEV
- **Deploy:** Vercel (front) + Render (back)

## Estrutura do Repositório

```
AbasteceMais/
├── backend/           # API Node.js + Express (modular)
│   └── src/
│       ├── modules/   # auth, vehicles, fuel, trips, admin
│       ├── shared/    # db, middleware, lib
│       ├── config/    # env
│       ├── app.ts
│       └── server.ts
├── frontend/          # React + Vite + TypeScript
│   └── src/
│       ├── modules/   # auth, vehicles, fuel, trips, admin
│       ├── shared/    # lib, components
│       ├── App.tsx
│       └── routes.tsx
├── DOCUMENTACAO_ARQUITETURA.md  # Detalhes de arquitetura e banco
└── README.md
```

## Executar o Projeto

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Configure DATABASE_URL no .env
npm run dev      # desenvolvimento (tsx watch)
npm run start    # produção
npm run test     # testes com vitest
npm run build    # typecheck (tsc --noEmit)
```

### Frontend

```bash
cd frontend
npm install
npm run dev      # desenvolvimento (Vite, porta 5173)
npm run build    # build de produção
npm run preview  # preview do build
npm run test     # testes com vitest
npm run lint     # eslint
```

## Documentação Detalhada

Consulte o arquivo `DOCUMENTACAO_ARQUITETURA.md` para:
- Esquema completo do banco de dados
- Relacionamentos entre tabelas
- Lógica de cálculo de viagem
- Roadmap de desenvolvimento por etapas
- Checklist de validação

## Licença

Projeto de portfólio desenvolvido para estudos e vaga de estágio em desenvolvimento web.
