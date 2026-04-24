# ⚔️ RPS ARENA — Rock Paper Scissors Game

A full-stack 2-player Rock Paper Scissors game with 6 rounds, persistent game history, and a clean deployment setup.

---

## Stack

- **Frontend**: Vanilla HTML/CSS/JS (single file, no build step)
- **Backend**: Node.js + Express
- **Database**: SQLite via `better-sqlite3`
- **Deployment**: Docker container (GCP Cloud Run or AWS App Runner)

---

## Run Locally

```bash
npm install
npm start
# Open http://localhost:3000
```

---

## Deploy to GCP Cloud Run (Free Tier)

GCP gives $300 free credit on sign-up. Cloud Run has a always-free tier too.

### Step 1 — Install gcloud CLI
https://cloud.google.com/sdk/docs/install

### Step 2 — Login and create project
```bash
gcloud auth login
gcloud projects create rps-arena-YOUR-ID --name="RPS Arena"
gcloud config set project rps-arena-YOUR-ID
gcloud services enable run.googleapis.com cloudbuild.googleapis.com
```

### Step 3 — Build and deploy
```bash
# From the project root:
gcloud builds submit --tag gcr.io/YOUR-PROJECT-ID/rps-arena
gcloud run deploy rps-arena \
  --image gcr.io/YOUR-PROJECT-ID/rps-arena \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 3000
```

### ⚠️ SQLite persistence note
Cloud Run is stateless — the SQLite file resets on each new container instance.
For real persistence, either:
- Use **Cloud SQL (PostgreSQL)** — free tier available
- Or use **Firestore** (GCP's NoSQL) — always free tier

For a demo/hackathon, SQLite works fine if you keep one instance running.

---

## Deploy to AWS App Runner (Free Tier)

AWS gives $300 free credit. App Runner has a free trial.

### Step 1 — Push to ECR
```bash
aws ecr create-repository --repository-name rps-arena --region us-east-1
# Follow ECR push instructions shown after repo creation
```

### Step 2 — Deploy via App Runner
- Go to AWS Console → App Runner
- Source: ECR image you just pushed
- Port: 3000
- Click Deploy

### Or use Elastic Beanstalk (easiest on AWS)
```bash
# Install EB CLI
pip install awsebcli
eb init rps-arena --platform node.js
eb create rps-arena-env
eb deploy
```

---

## Project Structure

```
rps-game/
├── server.js          # Express API + static file server
├── package.json
├── Dockerfile
├── public/
│   └── index.html     # Entire frontend (game + history)
└── games.db           # Auto-created on first run (SQLite)
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | /api/games | Save a completed game |
| GET | /api/games | Get all games (newest first) |

---

## Game Rules

- 6 rounds per game
- Stone beats Scissors
- Scissors beat Paper
- Paper beats Stone
- Same choice = Tie
- Player with most round wins after 6 rounds wins the game
