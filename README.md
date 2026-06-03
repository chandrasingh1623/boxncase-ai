# BoxNCase AI

An AI-powered answer engine with a generative UI. Ask a question in natural language
and get a synthesized, sourced answer with interactive, streamed UI components — backed
by your choice of LLM provider and a web search backend.

## Features

- **Generative UI** — answers stream in as rich, interactive components, not just text
- **Natural-language search** — question understanding with sourced, cited results
- **Multi-provider** — swap between LLM providers via the Vercel AI SDK:
  Anthropic, OpenAI, Google, Groq, Fireworks, DeepSeek, Azure, and xAI
- **Search backends** — pluggable web search (e.g. Tavily / SearXNG)
- **Business mode** — a dedicated `/business` experience alongside general `/search`

## Tech stack

| Layer     | Choice                                                            |
| --------- | ----------------------------------------------------------------- |
| Framework | [Next.js](https://nextjs.org) (App Router)                        |
| AI        | [Vercel AI SDK](https://sdk.vercel.ai) with multiple provider adapters |
| UI        | React, Tailwind CSS, [shadcn/ui](https://ui.shadcn.com) on Radix  |
| Hosting   | Vercel                                                            |

## Getting started

```bash
npm install
cp .env.local.example .env.local   # then fill in your keys
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

See `.env.local.example` for the full list. At minimum you'll need an API key for at
least one LLM provider and a search backend key. **Never commit real keys** — `.env*`
is gitignored.

## Credits

Built on [Morphic](https://github.com/miurla/morphic), an open-source AI answer engine
by [@miurla](https://github.com/miurla), and customized for BoxNCase. Licensed under
the terms of the upstream project (see [`LICENSE`](./LICENSE)).
