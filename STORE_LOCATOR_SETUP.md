# Store Locator - Guia de Setup e Deploy

Este documento contém as instruções completas para configurar e fazer deploy do Store Locator no ambiente VTEX IO.

## 📋 Índice

1. [Pré-requisitos](#pré-requisitos)
2. [Estrutura do Projeto](#estrutura-do-projeto)
3. [Configuração do Master Data](#configuração-do-master-data)
4. [Deploy dos Apps](#deploy-dos-apps)
5. [Configuração do Google Maps](#configuração-do-google-maps)
6. [Populando Dados de Teste](#populando-dados-de-teste)
7. [Testando a Solução](#testando-a-solução)
8. [Troubleshooting](#troubleshooting)

---

## Pré-requisitos

- Conta VTEX com acesso ao Admin
- VTEX CLI instalado e configurado (`vtex --version`)
- Acesso ao workspace de desenvolvimento
- Chave de API do Google Maps (para funcionalidade de mapa)

---

## Estrutura do Projeto

O projeto está organizado em três apps principais:

```
boilerplate-adventures/
├── app-service/              # VTEX IO Service (Backend)
│   ├── manifest.json
│   ├── package.json
│   └── node/
│       ├── index.ts          # Rotas principais
│       ├── clients.ts        # Clientes VTEX API
│       ├── handlers/         # Handlers dos endpoints
│       └── utils/            # Utilitários (Haversine, types)
│
├── app-custom/               # Componentes React
│   └── react/
│       └── components/
│           └── StoreLocator/ # Componentes do Store Locator
│
└── app-store/                # Store Theme
    └── store/
        ├── routes.json       # Rotas (inclui /nossas-lojas)
        └── blocks/
            └── custom/
                └── storelocator.jsonc
```

---

## Configuração do Master Data

### 1. Criar Entidade `stores` no Master Data

1. Acesse o **Admin VTEX** → **Store Settings** → **Storefront** → **Master Data**
2. Clique em **Data Entities**
3. Clique em **New Data Entity**
4. Configure:
   - **Name**: `stores`
   - **Display Name**: `Lojas`
   - **Primary Key**: `id` (auto-generated)

### 2. Criar Campos da Entidade

Adicione os seguintes campos na entidade `stores`:

| Campo              | Tipo          | Obrigatório | Descrição                  |
| ------------------ | ------------- | ----------- | -------------------------- |
| `name`             | String        | Sim         | Nome da loja               |
| `address`          | Object        | Sim         | Endereço completo          |
| `address.street`   | String        | Sim         | Rua                        |
| `address.number`   | String        | Sim         | Número                     |
| `address.district` | String        | Sim         | Bairro                     |
| `address.city`     | String        | Sim         | Cidade                     |
| `address.state`    | String        | Sim         | Estado (UF)                |
| `address.zipcode`  | String        | Sim         | CEP                        |
| `phone`            | String        | Não         | Telefone                   |
| `opening_hours`    | String        | Não         | Horário de funcionamento   |
| `latitude`         | Number        | Sim         | Latitude                   |
| `longitude`        | Number        | Sim         | Longitude                  |
| `active`           | Boolean       | Sim         | Loja ativa (default: true) |
| `tags`             | Array[String] | Não         | Tags opcionais             |

### 3. Criar Aplicação no Master Data (Opcional)

Para facilitar o gerenciamento via Admin:

1. Em **Master Data** → **Applications**
2. Clique em **New Application**
3. Nome: `Automax Stores`
4. Selecione a entidade `stores`
5. Configure os campos para exibição no formulário

---

## Deploy dos Apps

### 1. Deploy do Service (Backend)

```bash
cd app-service
vtex link
```

Ou para produção:

```bash
vtex publish
```

**Verificar se o service está rodando:**

```bash
vtex list
```

Você deve ver `hibrido.store-locator-service` na lista.

### 2. Deploy do App Custom (Componentes React)

```bash
cd app-custom
vtex link
```

### 3. Deploy do Store Theme

```bash
cd app-store
vtex link
```

### 4. Verificar Dependências

Certifique-se de que o `app-store/manifest.json` inclui:

```json
"dependencies": {
  "hibrido.adventures-custom": "0.x"
}
```

---

## Configuração do Google Maps

### 1. Obter API Key

1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um projeto ou selecione um existente
3. Ative a **Maps JavaScript API**
4. Crie uma **API Key** em **Credentials**
5. (Recomendado) Restrinja a API Key por domínio

### 2. Configurar no Store Theme

Edite `app-store/store/blocks/custom/storelocator.jsonc`:

```jsonc
"store-locator#main": {
  "props": {
    "googleMapsApiKey": "SUA_API_KEY_AQUI",
    "defaultLat": -23.5505,
    "defaultLng": -46.6333,
    "defaultZoom": 10
  }
}
```

**Alternativa:** Configure via Site Editor no Admin VTEX.

---

## Populando Dados de Teste

### Opção 1: Via Master Data API (Recomendado)

Use o script abaixo ou Postman/Insomnia:

```bash
# Exemplo de criação de loja via API
curl -X POST \
  https://{{account}}.vtexcommercestable.com.br/api/dataentities/stores/documents \
  -H 'Accept: application/vnd.vtex.ds.v10+json' \
  -H 'Content-Type: application/json' \
  -H 'X-VTEX-API-AppKey: {{appkey}}' \
  -H 'X-VTEX-API-AppToken: {{apptoken}}' \
  -d '{
    "name": "Loja Centro - São Paulo",
    "address": {
      "street": "Avenida Paulista",
      "number": "1000",
      "district": "Bela Vista",
      "city": "São Paulo",
      "state": "SP",
      "zipcode": "01310100"
    },
    "phone": "(11) 3000-0000",
    "opening_hours": "Segunda a Sexta: 9h às 18h | Sábado: 9h às 13h",
    "latitude": -23.5505,
    "longitude": -46.6333,
    "active": true
  }'
```

### Opção 2: Via Admin VTEX

1. Acesse **Master Data** → **Data Entities** → `stores`
2. Clique em **New Document**
3. Preencha os campos manualmente
4. **Importante:** Use um serviço de geocoding (ex: [Google Geocoding API](https://developers.google.com/maps/documentation/geocoding)) para obter `latitude` e `longitude` a partir do endereço

### Dados de Exemplo (5 Lojas)

```json
[
  {
    "name": "Loja Centro - São Paulo",
    "address": {
      "street": "Avenida Paulista",
      "number": "1000",
      "district": "Bela Vista",
      "city": "São Paulo",
      "state": "SP",
      "zipcode": "01310100"
    },
    "phone": "(11) 3000-0000",
    "opening_hours": "Segunda a Sexta: 9h às 18h",
    "latitude": -23.5505,
    "longitude": -46.6333,
    "active": true
  },
  {
    "name": "Loja Vila Olímpia - São Paulo",
    "address": {
      "street": "Rua Fidêncio Ramos",
      "number": "100",
      "district": "Vila Olímpia",
      "city": "São Paulo",
      "state": "SP",
      "zipcode": "04551010"
    },
    "phone": "(11) 3000-0001",
    "opening_hours": "Segunda a Sexta: 9h às 18h",
    "latitude": -23.5925,
    "longitude": -46.6875,
    "active": true
  },
  {
    "name": "Loja Copacabana - Rio de Janeiro",
    "address": {
      "street": "Avenida Atlântica",
      "number": "2000",
      "district": "Copacabana",
      "city": "Rio de Janeiro",
      "state": "RJ",
      "zipcode": "22021000"
    },
    "phone": "(21) 3000-0002",
    "opening_hours": "Segunda a Sábado: 10h às 20h",
    "latitude": -22.9711,
    "longitude": -43.1822,
    "active": true
  },
  {
    "name": "Loja Centro - Belo Horizonte",
    "address": {
      "street": "Avenida Afonso Pena",
      "number": "3000",
      "district": "Centro",
      "city": "Belo Horizonte",
      "state": "MG",
      "zipcode": "30130009"
    },
    "phone": "(31) 3000-0003",
    "opening_hours": "Segunda a Sexta: 9h às 18h",
    "latitude": -19.9167,
    "longitude": -43.9345,
    "active": true
  },
  {
    "name": "Loja Iguatemi - Curitiba",
    "address": {
      "street": "Avenida Cândido de Abreu",
      "number": "127",
      "district": "Centro Cívico",
      "city": "Curitiba",
      "state": "PR",
      "zipcode": "80530101"
    },
    "phone": "(41) 3000-0004",
    "opening_hours": "Segunda a Sábado: 10h às 22h",
    "latitude": -25.4284,
    "longitude": -49.2733,
    "active": true
  }
]
```

**Para obter coordenadas de um endereço:**

- Use [Google Geocoding API](https://developers.google.com/maps/documentation/geocoding/overview)
- Ou ferramentas online como [LatLong.net](https://www.latlong.net/)

---

## Testando a Solução

### 1. Verificar Endpoints do Service

```bash
# Listar lojas
curl https://{{account}}.vtexcommercestable.com.br/api/io/_v/private/hibrido.store-locator-service/v1/stores

# Buscar lojas por estado
curl "https://{{account}}.vtexcommercestable.com.br/api/io/_v/private/hibrido.store-locator-service/v1/stores?state=SP"

# Buscar lojas próximas
curl "https://{{account}}.vtexcommercestable.com.br/api/io/_v/private/hibrido.store-locator-service/v1/stores/near?lat=-23.5505&lon=-46.6333&radius=50"

# Buscar estados distintos
curl "https://{{account}}.vtexcommercestable.com.br/api/io/_v/private/hibrido.store-locator-service/v1/stores?distinct=state"
```

### 2. Acessar a Página

1. Acesse: `https://{{account}}.myvtex.com/nossas-lojas`
2. Verifique se:
   - O mapa carrega corretamente
   - As lojas aparecem como pins no mapa
   - Os filtros de Estado/Cidade funcionam
   - Ao clicar em uma loja, os detalhes são exibidos

### 3. Testar Funcionalidades

- ✅ Filtro por Estado
- ✅ Filtro por Cidade (após selecionar Estado)
- ✅ Clique no pin do mapa → abre detalhes
- ✅ Clique na loja na lista → seleciona no mapa
- ✅ Modal de detalhes exibe informações corretas

---

## Troubleshooting

### Problema: Service não responde

**Solução:**

1. Verifique se o service está linkado: `vtex list`
2. Verifique logs: `vtex logs hibrido.store-locator-service`
3. Confirme que o Master Data está configurado corretamente

### Problema: Mapa não carrega

**Solução:**

1. Verifique se a API Key do Google Maps está configurada
2. Verifique o console do navegador para erros
3. Confirme que a API Key tem permissão para Maps JavaScript API
4. Verifique restrições de domínio na API Key

### Problema: Lojas não aparecem

**Solução:**

1. Verifique se há lojas cadastradas no Master Data com `active=true`
2. Verifique se as coordenadas (latitude/longitude) estão preenchidas
3. Teste o endpoint diretamente: `/api/io/_v/private/hibrido.store-locator-service/v1/stores`

### Problema: Filtros não funcionam

**Solução:**

1. Verifique se os campos `address.state` e `address.city` estão preenchidos
2. Teste o endpoint de distinct: `?distinct=state` e `?distinct=city&state=SP`
3. Verifique o console do navegador para erros de API

### Problema: CORS ou 403 Forbidden

**Solução:**

1. O service deve ser acessado via proxy interno do VTEX
2. Use a URL: `/api/io/_v/private/hibrido.store-locator-service/v1/...`
3. Não use URLs externas diretamente

---

## Próximos Passos (Fase 2)

- [ ] Implementar busca por CEP
- [ ] Adicionar integração com Google Geocoding para obter coordenadas automaticamente
- [ ] Criar Admin App para gerenciamento visual de lojas
- [ ] Implementar cache distribuído
- [ ] Adicionar testes unitários e de integração
- [ ] Otimizar para grandes volumes (>500 lojas) com Algolia/Elasticsearch

---

## Suporte

Para dúvidas ou problemas:

1. Verifique os logs: `vtex logs`
2. Consulte a documentação VTEX IO
3. Verifique o console do navegador para erros no frontend

---

**Última atualização:** 2024
