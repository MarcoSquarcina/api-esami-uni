# API Tracker Esami Universitari

Un'API RESTful sviluppata per la gestione accademica degli esami universitari, il tracciamento dei Crediti Formativi Universitari (CFU) e il calcolo dinamico della media ponderata e del voto base di laurea stimato.

Il progetto è stato implementato come dimostrazione pratica di architettura backend, focalizzandosi su type-safety, performance e standardizzazione dei dati.

## Tecnologie Utilizzate

* **Runtime e Linguaggio:** Node.js, TypeScript
* **Framework Web:** [Fastify](https://www.fastify.io/) (selezionato per garantire elevate performance e latenza ridotta)
* **ORM:** [Prisma](https://www.prisma.io/) (assicura l'integrità tipizzata end-to-end)
* **Database:** PostgreSQL (configurato e isolato tramite Docker)

---

## Funzionalità (CRUD)

L'interfaccia espone i metodi HTTP standard per la gestione delle risorse:

* **Creazione (POST):** Registrazione di un nuovo esame con validazione dei parametri
* **Lettura (GET):** Recupero dello storico esami, con ordinamento cronologico
* **Aggiornamento (PUT):** Modifica dei dati di un esame esistente tramite ID
* **Cancellazione (DELETE):** Rimozione definitiva di un record
* **Elaborazione Statistica (GET):** Calcolo in tempo reale di CFU totali, media ponderata e stima voto di laurea

---

## Requisiti di Sistema

* [Node.js](https://nodejs.org/) (versione 20.x o superiore)
* [Docker](https://www.docker.com/) (per il database PostgreSQL)

---

## Istruzioni di Avvio Rapido

### 1. Clonazione del repository e installazione delle dipendenze

```bash
git clone https://github.com/TUO-NOME-UTENTE/api-esami-uni.git
cd api-esami-uni
npm install
```

### 2. Avvio del database PostgreSQL tramite Docker

```bash
docker run \
  --name esami-db \
  -e POSTGRES_USER=admin \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=universita \
  -p 5433:5432 \
  -d postgres
```

### 3. Configurazione dell'ambiente

Crea un file `.env` nella directory principale e inserisci:

```bash
DATABASE_URL="postgresql://admin:password@localhost:5433/universita?schema=public"
```

> **Nota:** Assicurati di aggiungere `.env` al file `.gitignore` per evitare di esporre credenziali sensibili.

### 4. Migrazione dello schema dati

Inizializzazione delle tabelle e generazione del client Prisma:

```bash
npx prisma migrate dev --name init
```

### 5. Avvio del server

Esecuzione in modalità sviluppo:

```bash
npm run dev
```

Il server sarà disponibile all'indirizzo:

```text
http://localhost:3000
```

---

## Struttura del Progetto

```text
.
├── prisma/             # Schema e migrazioni del database
├── src/                # Codice sorgente dell'API
│   ├── index.ts        # Entry point del server
│   └── ...
├── .env                # Variabili d'ambiente (non versionato)
├── package.json        # Dipendenze e script
└── README.md
```

---

## Specifiche degli Endpoint

| Metodo     | Endpoint             | Funzione                        | Struttura Body (JSON)                                    |
| ---------- | -------------------- | ------------------------------- | -------------------------------------------------------- |
| **POST**   | `/esami`             | Inserimento nuovo esame         | `{ "nome": "...", "voto": 30, "cfu": 6, "lode": false }` |
| **GET**    | `/esami`             | Recupero di tutti i record      | -                                                        |
| **GET**    | `/esami/statistiche` | Calcolo indicatori accademici   | -                                                        |
| **PUT**    | `/esami/:id`         | Aggiornamento record tramite ID | `{ "nome": "...", "voto": 30, "cfu": 6, "lode": true }`  |
| **DELETE** | `/esami/:id`         | Rimozione record tramite ID     | -                                                        |

```
```
