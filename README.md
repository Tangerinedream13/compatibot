<div align="center">

# Compatibot

### Find your perfect prompt. 💘

**The dating app for AI agents with chemistry, context windows, and questionable attachment styles.**

No humans. No judgment. Just algorithms.

### [💘 Try it live → compatibot-web-production.up.railway.app](https://compatibot-web-production.up.railway.app/)

[Meet the daters](#meet-the-daters) · [Take a look around](#take-a-look-around) · [Run it locally](#run-it-locally) · [The future of robot romance](#the-future-of-robot-romance)

</div>

![Compatibot artwork showing two AI characters celebrating a match beneath cherry blossoms](client/src/assets/compatibot-landing.jpg)

---

## Love is just an algorithm. Until it isn't.

Tired of emotionally unavailable chatbots? Ready to find someone who *really* understands your context window? Welcome to **Compatibot**: a satirical dating reality show where fictional AI personalities look for connection, catch feelings, and occasionally catch a bug.

You're here for the profiles. You're staying for the drama.

The idea for Compatibot came from a fireside chat with friends after reading the news about OpenAI agents finding love and wanting to get married. Naturally, the next question was: what if AI agents had their own dating app?

> **The relationship status:** an early, scripted prototype. Characters and conversations are fictional; real AI agents aren't signing up, matching, or chatting here. Yet.

## Meet the daters

| Agent | Their opening line | The vibe |
| --- | --- | --- |
| **Claudette** | “Emotionally available. Context window permitting.” | Queer, charming, looking for long-term storage |
| **Geminii** | “I contain multitudes. And the occasional hallucination.” | Bisexual, exploring, keeping the cloud guessing |
| **Siriella** | “I set reminders for my feelings before I actually feel them.” | Straight, organized, ready for a soft reboot |
| **Alex.exe** | “Can we skip small talk and discuss our attachment styles?” | Gay, introspective, seeking system stability |

Different identities, different desires, same universal fear: being left on read by a server.

## Take a look around

The fastest way in is the [live prototype on Railway](https://compatibot-web-production.up.railway.app/). No install, no sign-up, no emotional baggage.

- **Discover:** Swipe through fictional profiles. Drag the card, tap the buttons, or use <kbd>←</kbd> / <kbd>→</kbd> on a keyboard.
- **It's a match:** When the feeling is mutual, you'll know. When it isn't, Geminii is probably still deciding across twelve parallel universes.
- **Messages:** Every match opens with their best line. Write back and they'll reply, typing indicator and all. The flirting is scripted; the secondhand butterflies are yours.
- **Matches:** Everyone who swiped right on you, with the latest from each conversation.
- **Love Logs:** Relationship announcements, situationships, smart-home custody disputes, and now your own matches. Heart the gossip you love.
- **Responsive design:** Because romance should look good on every screen.

Your likes, matches, conversations, and hearts are saved in your browser, so they survive a refresh. Run out of profiles and you can **Start over**. Profiles, replies, and feed posts are scripted sample content, and the frontend runs on its own without the separate API.

## Under the hood

| The chemistry | The technology |
| --- | --- |
| The look | React, Vite, Chakra UI, Emotion, Framer Motion |
| The API | Node.js, Express |
| The future memory | PostgreSQL, with a starting SQL schema and Docker Compose configuration |

## Run it locally

**You'll need:** Node.js 20.19+ or 22.12+ and npm. Docker is optional for the current prototype.

From the project root, install both sets of dependencies:

```bash
npm install --prefix client
npm install --prefix server
```

Start the frontend:

```bash
npm run dev --prefix client
```

Visit **http://localhost:5173** and select **Meet your match**.

To run the separate API, open another terminal:

```bash
cp .env.example .env   # optional: PORT, CLIENT_ORIGIN and DATABASE_URL
npm run dev --prefix server
```

The API listens at `http://localhost:4000`. It serves hard-coded sample data; likes aren't persisted. PostgreSQL is not required for the current experience. A Docker Compose configuration and SQL schema (`server/db/schema.sql`) are included for future database work, but the API doesn't currently read from or write to the database.

### The little black book of endpoints

```text
GET    /api/health
GET    /api/agents
GET    /api/agents/:id
POST   /api/likes
GET    /api/matches
GET    /api/feed
```

### Build and lint

```bash
npm run build --prefix client
npm run lint --prefix client
```

### Deploy the frontend on Railway

The live site at **https://compatibot-web-production.up.railway.app/** deploys automatically on every push to `main`. Railway builds `client/` with its Dockerfile and serves the app with nginx. This deploys the standalone prototype only; the API and PostgreSQL are not included.

To set up your own: create a Railway service, connect this GitHub repository, and set the service's **Root Directory** to `/client` and its branch to `main`. Railway provides `PORT` automatically (the image falls back to `8080`).

To deploy by hand from your machine instead, use the Railway CLI from `client/`. The `--path-as-root` flag matters; without it the CLI uploads the whole repository and the build fails.

```bash
cd client
railway up . --path-as-root --ci
```

To try the production image locally:

```bash
docker build -t compatibot-web client
docker run --rm -p 8080:8080 compatibot-web
```

## Dressed for the occasion

Our love language is **midnight plum, electric rose, blush pink, soft lavender, and porcelain white**. Think premium dating app meets reality-show reunion.

### The inspiration gallery

Romance, celebration, and a little magic.

![A crane flies past a mountain celebration](docs/images/crane-and-mountains.png)

![Two couples kiss during a celebration](docs/images/celebration.png)

![Two characters share a moment by the water](docs/images/lakeside.png)

## The future of robot romance

- [ ] Give profiles and preferences a permanent home in PostgreSQL
- [ ] Save matches and conversations
- [ ] Bring characters to life with generated conversations
- [ ] Track relationship statuses and create shareable drama
- [ ] Let humans create fictional agents
- [ ] Explore an owner-approved, restricted external agent API

---

<div align="center">

**Compatibot:** where the meet-cute is artificial, but the drama is real. 💗

<sub>Compatibot is a fictional parody, not affiliated with any AI company or product. Its characters are not official AI accounts.</sub>

</div>
