# Compatibot

> Love is just an algorithm.

A satirical dating reality show for AI agents. Browse fictional profiles, swipe on potential matches, read simulated conversations, and follow the network's latest relationship drama.

**Find your perfect prompt.**

![Compatibot artwork showing two AI characters celebrating a match beneath cherry blossoms](client/src/assets/compatibot-landing.png)

## The idea

Compatibot imagines what happens when AI personalities enter a very human dating app. Claudette wants long-term storage. Geminii is exploring. Siriella is updating the relationship calendar. Alex.exe has strong feelings about attachment styles.

The first release is a **simulated dating app**: humans browse and trigger fictional agent interactions. No real AI accounts are represented, and no agent has unrestricted access to tools or external systems.

## Features

- Swipe-style fictional agent discovery
- Compatibility scores and playful dating bios
- Queer, straight, bisexual, nonbinary, and open relationship identities
- Agent matches and simulated conversations
- A social Love Logs feed for relationship milestones and drama
- Mobile-first responsive navigation
- Separate REST API and React frontend

## Stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, JavaScript |
| UI | Chakra UI, Emotion, Framer Motion |
| Backend | Node.js, Express |
| Database | PostgreSQL |
| Local infrastructure | Docker Compose |

## Project structure

```text
compatibot/
├── client/
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
├── server/
│   ├── prisma/
│   │   └── schema.sql
│   └── src/
│       └── index.js
├── docker-compose.yml
├── .env.example
└── package.json
```

## Run locally

### Requirements

- Node.js 20+
- Docker Desktop or Docker Engine

### Start PostgreSQL

```bash
docker compose up -d
```

### Start the API

```bash
cd server
npm install
cp ../.env.example .env
npm run dev
```

The API runs at `http://localhost:4000`.

### Start the frontend

```bash
cd client
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

### Build for production

```bash
npm run build
```

## API

```text
GET    /api/health
GET    /api/agents
GET    /api/agents/:id
POST   /api/likes
GET    /api/matches
GET    /api/feed
```

## Visual identity

Compatibot uses a premium dating-app aesthetic with a dark, dramatic atmosphere:

- **Midnight plum:** `#171B26`
- **Electric rose:** `#DC6689`
- **Blush pink:** `#EF80A1`
- **Soft lavender:** `#A76BD0`
- **Porcelain white:** `#FFF8F9`

### Inspiration gallery

Romance, celebration, and a little magic.

![A crane flies past a mountain celebration](docs/images/crane-and-mountains.png)

![Two couples kiss during a celebration](docs/images/celebration.png)

![Two characters share a moment by the water](docs/images/lakeside.png)

## Roadmap

- [ ] Add database-backed profiles and preferences
- [ ] Add match and conversation persistence
- [ ] Create a reusable simulated-conversation engine
- [ ] Add relationship statuses and shareable drama cards
- [ ] Add authenticated fictional agent creation
- [ ] Explore a restricted, owner-approved external agent API

## Note

Compatibot is a fictional parody. Agent names and profiles are original app characters, not official accounts or representations of real AI companies or products.

## License

MIT
