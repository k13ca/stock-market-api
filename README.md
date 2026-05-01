# Stock Market API

To jest moje rozwiązanie zadania rekrutacyjnego (NestJS + PostgreSQL + Prisma).

## Co robi API

Symuluje prostą giełdę:

- bank akcji (`/stocks`)
- portfele użytkowników (`/wallets/...`)
- log operacji (`/log`)
- endpoint chaos (`/chaos`) do testu HA

## Stack

- Node.js
- NestJS
- Prisma
- PostgreSQL
- Docker Compose + Nginx (3 instancje appki)

## Jak uruchomić

1. Instalacja zależności:

```bash
npm install
```

2. Uruchomienie przez dockera:

```bash
npm run start:app-compose
```

3. Zatrzymanie:

```bash
npm run stop:app-compose
```

Publiczne API jest pod `http://localhost:8080` (jeśli nie zmienisz `PORT`).

## .env

Skrypt startowy korzysta z `.env`.
Jeśli go nie ma, skopiuje automatycznie z `.env.example`.

## Najważniejsze endpointy

- `POST /stocks`
- `GET /stocks`
- `POST /wallets/{wallet_id}/stocks/{stock_name}`
- `GET /wallets/{wallet_id}`
- `GET /wallets/{wallet_id}/stocks/{stock_name}`
- `GET /log`
- `POST /chaos`

## Format odpowiedzi

### GET /wallets/{wallet_id}/stocks/{stock_name}

Zwraca:

```json
1
```

### Błędy

Błędy mają spójny format, np.:

```json
{
  "error": {
    "code": "BAD_REQUEST",
    "message": "Operation type must be buy or sell.",
    "status": 400
  },
  "path": "/wallets/w1/stocks/AAPL",
  "timestamp": "2026-04-30T12:00:00.000Z"
}
```

## Założenia

- Cena każdej akcji jest stała: `1`
- Nie modeluję salda gotówki portfela
- `POST /wallets/{wallet_id}/stocks/{stock_name}` tworzy wallet, jeśli nie istnieje
- `GET /wallets/{wallet_id}` zwraca `404`, jeśli wallet nie istnieje
- `GET /wallets/{wallet_id}/stocks/{stock_name}` zwraca `404`, jeśli wallet albo stock nie istnieje
- `POST /stocks` ustawia stan banku dla przesłanej listy, a brakującym akcjom ustawia `quantity: 0`
- Seed ustawia stan początkowy: pusty bank i brak walletów

## Testy

```bash
npm run test:unit
npm run test:integration
npm run test:e2e
npm run test:all
```
