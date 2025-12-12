#!/bin/bash

# Script para popular lojas de exemplo no Master Data
# Uso: ./populate-sample-stores.sh <account> <appkey> <apptoken>

ACCOUNT=${1:-"hibrido"}
APPKEY=${2:-""}
APPTOKEN=${3:-""}

if [ -z "$APPKEY" ] || [ -z "$APPTOKEN" ]; then
  echo "Erro: AppKey e AppToken são obrigatórios"
  echo "Uso: ./populate-sample-stores.sh <account> <appkey> <apptoken>"
  exit 1
fi

BASE_URL="https://${ACCOUNT}.vtexcommercestable.com.br/api/dataentities/stores/documents"

echo "Populando lojas de exemplo..."

# Loja 1: São Paulo - Centro
curl -X POST "$BASE_URL" \
  -H "Accept: application/vnd.vtex.ds.v10+json" \
  -H "Content-Type: application/json" \
  -H "X-VTEX-API-AppKey: $APPKEY" \
  -H "X-VTEX-API-AppToken: $APPTOKEN" \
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

echo -e "\n✓ Loja 1 criada"

# Loja 2: São Paulo - Vila Olímpia
curl -X POST "$BASE_URL" \
  -H "Accept: application/vnd.vtex.ds.v10+json" \
  -H "Content-Type: application/json" \
  -H "X-VTEX-API-AppKey: $APPKEY" \
  -H "X-VTEX-API-AppToken: $APPTOKEN" \
  -d '{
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
  }'

echo -e "\n✓ Loja 2 criada"

# Loja 3: Rio de Janeiro - Copacabana
curl -X POST "$BASE_URL" \
  -H "Accept: application/vnd.vtex.ds.v10+json" \
  -H "Content-Type: application/json" \
  -H "X-VTEX-API-AppKey: $APPKEY" \
  -H "X-VTEX-API-AppToken: $APPTOKEN" \
  -d '{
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
  }'

echo -e "\n✓ Loja 3 criada"

# Loja 4: Belo Horizonte - Centro
curl -X POST "$BASE_URL" \
  -H "Accept: application/vnd.vtex.ds.v10+json" \
  -H "Content-Type: application/json" \
  -H "X-VTEX-API-AppKey: $APPKEY" \
  -H "X-VTEX-API-AppToken: $APPTOKEN" \
  -d '{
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
  }'

echo -e "\n✓ Loja 4 criada"

# Loja 5: Curitiba - Iguatemi
curl -X POST "$BASE_URL" \
  -H "Accept: application/vnd.vtex.ds.v10+json" \
  -H "Content-Type: application/json" \
  -H "X-VTEX-API-AppKey: $APPKEY" \
  -H "X-VTEX-API-AppToken: $APPTOKEN" \
  -d '{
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
  }'

echo -e "\n✓ Loja 5 criada"
echo -e "\n✅ Todas as lojas de exemplo foram criadas com sucesso!"

