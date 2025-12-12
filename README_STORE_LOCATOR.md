# Store Locator - MVP Completo

## 📦 Entregáveis

Este repositório contém a implementação completa do MVP do Store Locator conforme especificado no documento de arquitetura.

### Estrutura de Arquivos

```
boilerplate-adventures/
├── app-service/                          # VTEX IO Service (Backend)
│   ├── manifest.json                     # Configuração do service
│   ├── package.json                      # Dependências
│   └── node/
│       ├── index.ts                      # Rotas e configuração
│       ├── clients.ts                    # Clientes VTEX API
│       ├── handlers/
│       │   ├── getStores.ts              # GET /api/stores
│       │   ├── getStoreById.ts           # GET /api/stores/:id
│       │   ├── getStoresNear.ts          # GET /api/stores/near
│       │   └── geocodeZip.ts             # POST /api/geocode-zip
│       └── utils/
│           ├── haversine.ts              # Cálculo de distância
│           └── types.ts                  # Tipos TypeScript
│
├── app-custom/                           # Componentes React
│   └── react/
│       ├── StoreLocator.ts               # Export do componente
│       └── components/
│           └── StoreLocator/
│               ├── index.tsx             # Componente principal
│               ├── typings/
│               │   └── StoreTypes.ts     # Tipos
│               ├── services/
│               │   └── StoreLocatorService.ts  # Service client
│               └── components/
│                   ├── StoreMap/         # Mapa Google Maps
│                   ├── StoreList/        # Lista de lojas
│                   ├── StoreFilters/     # Filtros Estado/Cidade
│                   └── StoreDetails/     # Modal de detalhes
│
├── app-store/                            # Store Theme
│   └── store/
│       ├── routes.json                   # Rota /nossas-lojas
│       └── blocks/
│           └── custom/
│               └── storelocator.jsonc    # Bloco da página
│
├── STORE_LOCATOR_SETUP.md               # Guia completo de setup
└── README_STORE_LOCATOR.md              # Este arquivo
```

## 🚀 Quick Start

### 1. Configurar Master Data

Siga as instruções em `STORE_LOCATOR_SETUP.md` para:

- Criar entidade `stores` no Master Data
- Configurar campos necessários

### 2. Deploy dos Apps

```bash
# Service
cd app-service
vtex link

# Componentes React
cd ../app-custom
vtex link

# Store Theme
cd ../app-store
vtex link
```

### 3. Configurar Google Maps API Key

Edite `app-store/store/blocks/custom/storelocator.jsonc` e adicione sua API key:

```jsonc
"store-locator#main": {
  "props": {
    "googleMapsApiKey": "SUA_API_KEY"
  }
}
```

### 4. Popular Dados de Teste

Use o script em `STORE_LOCATOR_SETUP.md` ou crie lojas via Admin VTEX.

### 5. Acessar a Página

Acesse: `https://{{account}}.myvtex.com/nossas-lojas`

## ✅ Funcionalidades Implementadas

### Backend (Service)

- ✅ `GET /api/stores` - Listagem com filtros (state, city, active)
- ✅ `GET /api/stores?distinct=state` - Lista de estados
- ✅ `GET /api/stores?distinct=city&state=SP` - Lista de cidades por estado
- ✅ `GET /api/stores/near?lat={}&lon={}&radius={}` - Busca por proximidade (Haversine)
- ✅ `GET /api/stores/:id` - Detalhes de uma loja
- ✅ `POST /api/geocode-zip` - Geocodificação de CEP (ViaCEP)

### Frontend (Store Theme)

- ✅ Página `/nossas-lojas` com rota configurada
- ✅ Mapa interativo (Google Maps) com pins das lojas
- ✅ Lista de lojas com informações básicas
- ✅ Filtros dinâmicos (Estado → Cidade)
- ✅ Modal de detalhes ao clicar em loja
- ✅ Responsivo (mobile-first)

## 📋 Checklist de Deploy

- [ ] Master Data configurado (entidade `stores`)
- [ ] Service deployado e linkado
- [ ] App Custom deployado e linkado
- [ ] Store Theme deployado e linkado
- [ ] Google Maps API Key configurada
- [ ] Pelo menos 1 loja cadastrada no Master Data
- [ ] Teste de acesso à página `/nossas-lojas`
- [ ] Teste de filtros (Estado/Cidade)
- [ ] Teste de interação com mapa

## 🔧 Tecnologias Utilizadas

- **Backend:** VTEX IO Service (Node.js + TypeScript)
- **Frontend:** React + VTEX Store Framework
- **Maps:** Google Maps JavaScript API
- **Storage:** VTEX Master Data
- **API Client:** Axios

## 📚 Documentação Adicional

Consulte `STORE_LOCATOR_SETUP.md` para:

- Instruções detalhadas de setup
- Configuração do Master Data
- População de dados de teste
- Troubleshooting
- Próximos passos (Fase 2)

## 🐛 Troubleshooting Rápido

**Service não responde:**

```bash
vtex list  # Verificar se está linkado
vtex logs hibrido.store-locator-service
```

**Mapa não carrega:**

- Verificar API Key do Google Maps
- Verificar console do navegador
- Confirmar permissões da API Key

**Lojas não aparecem:**

- Verificar Master Data (lojas com `active=true`)
- Verificar coordenadas (latitude/longitude)
- Testar endpoint: `/api/io/_v/private/hibrido.store-locator-service/v1/stores`

## 📝 Notas de Implementação

- O service usa Master Data v2 para armazenamento
- Cálculo de distância usa fórmula de Haversine
- Filtros são aplicados no backend (otimização)
- Mapa usa Google Maps (pode ser substituído por Mapbox)
- Componentes usam CSS Handles para customização

## 🎯 Próximas Melhorias (Fase 2)

- [ ] Busca por CEP com geocodificação automática
- [ ] Admin App para gerenciamento visual
- [ ] Import CSV de lojas
- [ ] Integração com Algolia para grandes volumes
- [ ] Cache distribuído
- [ ] Testes automatizados

---

**Desenvolvido conforme especificação do teste técnico - Automax**
