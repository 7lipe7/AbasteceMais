# AbasteceMais — Documentação de Arquitetura

## Visão Geral

O **AbasteceMais** é um sistema Full Stack para gestão de veículos, comparação de combustíveis e planejamento de viagens. O objetivo é ajudar motoristas a descobrir quanto vão gastar com combustível, comparar opções e planejar trajetos.

O projeto está organizado em **módulos autônomos**, de forma que cada funcionalidade possa ser desenvolvida sem misturar responsabilidades.

---

## 1. Funcionalidades Principais

| Módulo | Responsabilidade |
|--------|------------------|
| **Autenticação e Usuários** | Cadastro, login, recuperação de senha e perfil individual |
| **Minha Garagem** | Cadastro de veículos a partir da base oficial INMETRO |
| **Calculadora de Combustível** | Comparação entre gasolina, etanol e outros combustíveis compatíveis |
| **Planejador de Viagens** | Origem, destino, rota, distância, consumo e custo estimado |
| **Histórico e Relatórios** | Viagens realizadas, gastos e consumo acumulado |
| **Administração** | Atualização da base de veículos, preços e gerenciamento do sistema |

---

## 2. Fluxo Principal do Usuário

Exemplo de planejamento de viagem:

1. **Veículo** — Usuário seleciona um veículo da sua garagem (ex: Honda Civic 2020, consumo rodoviário: 13 km/L)
2. **Combustível** — Usuário escolhe o tipo (gasolina, etanol, etc.)
3. **Destino** — Usuário informa o destino (ex: Campinas, SP)
4. **Resultado** — Sistema exibe distância e custo estimado

**Exemplo de cálculo:** 115 km com gasolina a R$ 6,50/L e consumo de 13 km/L = R$ 57,50

---

## 3. Arquitetura Tecnológica

| Camada | Tecnologia |
|--------|------------|
| Front-end | React + Vite |
| Estilização | CSS |
| Back-end | Node.js + Express |
| Banco de dados | PostgreSQL |
| Autenticação | JWT |
| Mapas e rotas | Google Maps Routes API |
| Dados de veículos | INMETRO PBEV |
| Versionamento | Git + GitHub |
| Deploy | Vercel (front) + Render (back) |

---

## 4. Estrutura do Banco de Dados

O banco separa **dados oficiais** (INMETRO) dos **dados pessoais** do usuário.

### Tabelas

| Tabela | Responsabilidade |
|--------|------------------|
| `users` | Usuários do sistema |
| `vehicle_models` | Modelos e versões oficiais (INMETRO) |
| `vehicle_consumption` | Consumo por combustível de cada modelo |
| `user_vehicles` | Veículos cadastrados por cada usuário |
| `fuel_prices` | Preços dos combustíveis |
| `trips` | Planejamento e histórico de viagens |

### Relacionamentos Principais

```
users ──possui──> user_vehicles ──referencia──> vehicle_models
users ──realiza──> trips
trips ──utiliza──> user_vehicles
user_vehicles ──referencia──> vehicle_consumption
```

---

## 5. Lógica do Cálculo de Viagem

O funcionamento segue estes passos:

1. Usuário escolhe o veículo da garagem
2. Sistema identifica o consumo oficial daquele veículo
3. Usuário escolhe o combustível compatível
4. Sistema obtém a rota e a distância (via API de mapas)
5. Sistema calcula o combustível necessário
6. Sistema calcula o custo estimado

### Fórmulas

**Litros necessários:**

```
Litros = Distância / Consumo
```

**Custo estimado:**

```
Custo = Litros × Preço por litro
```

### Melhoria de Precisão

Utilizar consumo urbano ou rodoviário conforme o tipo de trajeto, ou uma estimativa combinada quando a rota tiver os dois tipos.

---

## 6. Estrutura do Projeto (por Módulos)

### Backend

```
backend/src/
├── config/
│   └── env.ts
├── lib/
│   └── httpError.ts
├── modules/
│   ├── auth/          # cadastro, login, JWT, perfil
│   ├── vehicles/      # garagem, modelos INMETRO, consumo
│   ├── fuel/          # calculadora, preços de combustível
│   ├── trips/         # planejador e histórico de viagens
│   └── admin/         # administração do sistema
├── shared/
│   ├── db/            # conexão PostgreSQL
│   ├── middleware/    # autenticação JWT, tratamento de erros
│   └── lib/           # utilitários compartilhados
├── app.ts
└── server.ts
```

### Frontend

```
frontend/src/
├── modules/
│   ├── auth/
│   ├── vehicles/
│   ├── fuel/
│   ├── trips/
│   └── admin/
├── shared/
│   ├── lib/           # fuelCalc.ts (reaproveitado)
│   └── components/
├── App.tsx
└── routes.tsx
```

---

## 7. Roadmap de Desenvolvimento

| Etapa | Nome | Descrição |
|-------|------|-----------|
| 1 | **Fundação** | Estrutura do projeto, PostgreSQL, autenticação e usuários |
| 2 | **Base INMETRO** | Importação, tratamento e consulta dos modelos e consumos |
| 3 | **Garagem** | Cadastro, edição, exclusão e seleção de veículos |
| 4 | **Combustíveis** | Comparação de preços e cálculo de consumo |
| 5 | **Mapas** | Integração com API de rotas e planejamento de viagens |
| 6 | **Histórico** | Salvar simulações, relatórios e estatísticas |
| 7 | **Finalização** | Testes, segurança, documentação e publicação |

---

## 8. Diferenciais Futuros

- Comparação de custo entre dois veículos
- Histórico de abastecimentos reais
- Estimativa de gastos mensais
- Custo de ida e volta
- Comparação entre rotas alternativas

---

## 9. Checklist de Validação

Antes de considerar uma versão pronta, verificar:

- [ ] O comparador escolhe o combustível correto em diferentes cenários
- [ ] O sistema rejeita preços, litros e consumos inválidos
- [ ] Um usuário não consegue consultar dados de outra conta
- [ ] A edição de um veículo atualiza os dados utilizados no comparador
- [ ] O total do abastecimento corresponde aos litros multiplicados pelo preço
- [ ] O consumo real só aparece quando existem leituras suficientes
- [ ] O histórico respeita o veículo e o período selecionados
- [ ] A aplicação abre após a instalação e informa quando está offline
- [ ] Os dados pendentes de sincronização não são perdidos silenciosamente
- [ ] O login, a recuperação de senha e o logout funcionam corretamente
