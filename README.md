# VentureBird API 🐦

Monitor VC tweets for relevant keywords and get GPT-generated outreach openers.

## Features

- **VC Watchlist**: 50+ active VCs who tweet frequently
- **Space Keywords**: fintech, devtools, healthtech, ai, crypto, ecommerce, saas, climate, edtech, creator
- **Tweet Monitoring**: Checks every 30 minutes via cron
- **AI Openers**: GPT-4 generates personalized DM openers
- **Alerts**: Email (Resend) + webhook (Slack/Telegram)

## Quick Start

```bash
# Install
npm install

# Set up environment
cp .env.example .env
# Edit .env with your credentials

# Run migrations
npm run migrate

# Start dev server
npm run dev

# Build for production
npm run build
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/api/spaces` | List available spaces |
| POST | `/api/users` | Register user |
| GET | `/api/alerts/:userId` | Get user's alerts |
| POST | `/api/check` | Manually trigger check |
| GET | `/api/vcs` | List all VCs |
| GET | `/api/stats` | Get stats |

## Register a User

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "founder@startup.com",
    "space": "fintech",
    "webhook_url": "https://hooks.slack.com/..."
  }'
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | Postgres connection string | Yes |
| `OPENAI_API_KEY` | OpenAI API key | Yes |
| `RESEND_API_KEY` | Resend API key for emails | No |
| `PORT` | Server port (default: 3000) | No |
| `ENABLE_CRON` | Enable scheduled checks (default: true) | No |

## Deploy to Railway

1. Create a new Railway project
2. Add Postgres database
3. Connect this repo
4. Set environment variables:
   - `OPENAI_API_KEY`
   - `RESEND_API_KEY` (optional)
5. Deploy!

Railway will automatically:
- Detect Node.js
- Run `npm install` and `npm run build`
- Start with `npm run migrate && npm start`

## Tech Stack

- **Runtime**: Node.js + TypeScript
- **Database**: PostgreSQL (raw SQL via pg)
- **AI**: OpenAI GPT-4
- **Email**: Resend
- **Twitter**: bird CLI

## License

MIT
