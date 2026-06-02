# 🪩 Madonna — Confessions on a Dance Floor II Countdown

The ultimate fan countdown app for Madonna's *Confessions on a Dance Floor II*.

**Features:**
- ⏱ Live countdown clock to July 3, 2025
- 📰 AI-powered news headlines (Claude + web search)
- 💿 Song of the Day with Spotify & YouTube links
- 🎪 Concert photo gallery via Flickr API
- 🎤 Confessions Booth — AI rewrites your confession in Madonna's voice
- 🎰 Lyric Slot Machine
- 🎵 Full discography timeline (1983–2025)
- 🪩 Greeting modal with an iconic Madonna quote

Built with Next.js 14, deployed on Vercel.

---

## Setup

### 1. Clone & install

```bash
git clone https://github.com/YOUR_USERNAME/madonna-countdown.git
cd madonna-countdown
npm install
```

### 2. Add environment variables

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in:

| Variable | Where to get it |
|---|---|
| `ANTHROPIC_API_KEY` | [console.anthropic.com](https://console.anthropic.com) |
| `NEXT_PUBLIC_FLICKR_API_KEY` | [flickr.com/services/api/keys](https://www.flickr.com/services/api/keys) |

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deploy to Vercel

### Option A — Vercel CLI

```bash
npm i -g vercel
vercel
```

When prompted, add your environment variables. Vercel will give you a live URL instantly.

### Option B — GitHub → Vercel Dashboard (recommended)

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your `madonna-countdown` repository
4. Under **Environment Variables**, add:
   - `ANTHROPIC_API_KEY`
   - `NEXT_PUBLIC_FLICKR_API_KEY`
5. Click **Deploy**

Every push to `main` auto-deploys. ✦

---

## Customisation

| What | Where |
|---|---|
| Release date | `RELEASE_DATE` constant in `app/MadonnaCountdown.jsx` |
| Song list | `MADONNA_SONGS` array |
| Discography | `DISCOGRAPHY` array |
| Greeting quote | `GreetingModal` component |
| Concert photo search queries | `TOUR_QUERIES` array |

---

## Architecture

```
app/
├── layout.jsx          # Root layout — fonts, metadata
├── page.jsx            # Server entry point
├── MadonnaCountdown.jsx # All UI (client component)
└── api/
    └── claude/
        └── route.js    # Server-side Anthropic proxy
```

The Anthropic API key never touches the browser — all Claude calls go through `/api/claude`.

---

*Made with devotion. For the true believers. 🪩*
