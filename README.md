# 🔍 AI Social Scraper

A lightweight toolkit for scraping social media data using AI-powered agents. Supports TikTok, Instagram, YouTube, and more via x402 micropayments.

## Features

- **Multi-Platform** — TikTok, Instagram, YouTube, Reddit, LinkedIn
- **AI-Powered** — Smart extraction and analysis
- **Pay-Per-Call** — No subscriptions, just pay per request
- **Rate Limiting** — Built-in throttling and retry logic
- **Type Safe** — Full TypeScript support

## Supported Platforms

| Platform | Data Available |
|----------|---------------|
| TikTok | Profiles, videos, comments, trends |
| Instagram | Profiles, posts, stories, reels |
| YouTube | Channels, videos, comments, transcripts |
| Reddit | Posts, comments, subreddits |
| LinkedIn | Profiles, companies, posts |

## Quick Start

```bash
npm install
npm run demo
```

## Example

```typescript
import { SocialScraper } from './src/scraper';

const scraper = new SocialScraper();

// Scrape TikTok profile
const profile = await scraper.tiktok.profile('charlidamelio');
console.log(profile);

// Scrape YouTube channel
const channel = await scraper.youtube.channel('@MrBeast');
console.log(channel);
```

## API Methods

```typescript
// TikTok
scraper.tiktok.profile(username)
scraper.tiktok.videos(username, limit)
scraper.tiktok.trending()

// Instagram
scraper.instagram.profile(username)
scraper.instagram.posts(username, limit)
scraper.instagram.stories(username)

// YouTube
scraper.youtube.channel(channelId)
scraper.youtube.videos(channelId, limit)
scraper.youtube.search(query)
```

## Environment

```bash
WALLET_PATH=~/.agentcash/wallet.json
NETWORK=base
```

## Use Cases

- **Market Research** — Track competitors and trends
- **Content Analysis** — Analyze what content performs best
- **Lead Generation** — Find contacts and company info
- **Sentiment Analysis** — Understand audience reactions

## License

MIT
