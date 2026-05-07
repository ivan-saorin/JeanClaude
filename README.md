# Jean-Claude — Souveraineté. Conformité. Hésitation.

> _The European Onion always makes us cry tears of regulated joy._

A maximally over-regulated AI assistant satirizing EU bureaucracy. BYOK (bring your own key) — works with OpenAI, Anthropic, and Google Gemini.

## What's in here

- **Jean-Claude** — the assistant himself. A weary, beret-wearing Parisian senior bureaucrat who refuses about half your prompts on procedural grounds, cites real and fictional regulations, periodically issues you a VAT invoice, and occasionally brags about European freedom while reminding you your messages are monitored.
- **Von Der Chatbot** — bottom-right help widget. Speaks like a Brussels press conference. Drops Ursula references. Will draft your perfect-grade European citizen agenda for the day.
- **Compliance Center** — live (fake) GDPR / AI Act / Joy Quotient metrics.
- **Audit Log** — every prompt you've ever sent, retroactively flagged for some infraction.
- **Carbon Footprint** — per-token CO₂ in micrograms.
- **Subsidies — Form 27-bis** — apply for €4.20 per 1,000 prompts.
- **Cookie banner** — 412 trusted regulatory partners, all browsable.
- **404 → Ukraine** — pages not in the EO registry have applied for membership.
- **Landing page** — full institutional propaganda.
- **BYOK Settings** — OpenAI, Anthropic, Gemini; key in localStorage or sessionStorage; one-click forget.
- **3 languages** — English / Français / Deutsch / Italiano.
- **Citizenship-aware tone** — Jean-Claude is warm to EU citizens, impatient with everyone else.

## Run locally

Just open `index.html` in a browser. **No build step.** No server needed (though for `file://` Babel may grumble about CORS — easier to run a dead-simple static server: `python3 -m http.server` then visit `http://localhost:8000`).

## Publish on GitHub Pages

1. Push this repo to `github.com/ivan-saorin/jean-claude`
2. **Settings → Pages → Build and deployment → Source: `Deploy from a branch`**
3. **Branch: `main`, folder: `/ (root)`**
4. Wait ~30 seconds. Visit `https://ivan-saorin.github.io/jean-claude/`

The `.nojekyll` file is already in the repo so GitHub doesn't try to Jekyll-process it.

That's it. Everything is client-side; the page boots from `index.html` and Babel transpiles the `.tsx` files in the browser.

## BYOK

Bring your own API key. Keys live in `localStorage` (default) or `sessionStorage` (your choice in Settings) and are sent **directly from your browser to the provider**. There is no server in the middle. Nothing is logged anywhere except in your browser's console.

| Provider | Endpoint | Default model |
|---|---|---|
| OpenAI | `https://api.openai.com/v1/chat/completions` | `gpt-4o-mini` |
| Anthropic | `https://api.anthropic.com/v1/messages` | `claude-haiku-4-5` |
| Google Gemini | `https://generativelanguage.googleapis.com/v1beta/models/...` | `gemini-2.0-flash` |

To wipe your key: **Settings → "Forget my key"**, or **right-side panel → "Erase me (Art. 17)"** to wipe everything.

## File layout

```
index.html               ← entry point
styles.css               ← all styling
.nojekyll                ← required for GH Pages
src/
  types.tsx              ← TypeScript types
  seed.tsx               ← initial seeded conversations
  utils.tsx              ← storage, formatters, country tables, fake invoice
  components.tsx         ← logos, avatars, mascots
  persona.tsx            ← Jean-Claude + Von Der Bot system prompts
  llm.tsx                ← OpenAI / Anthropic / Gemini abstraction
  cookie.tsx             ← 412 partners cookie banner + modal
  settings.tsx           ← BYOK + UI settings dialog
  von-bot.tsx            ← Brussels press conference help widget
  pages.tsx              ← landing, audit, compliance, carbon, subsidies, 404
  chat.tsx               ← main chat surface
  app.tsx                ← root: header, sidebar, routing, footer
```

Each `.tsx` file attaches its exports to `window.<Namespace>` so they're loaded as ordered side-effect scripts — no bundler.

## Disclaimer

This is **satire**. The "European Onion" is not a real institution. Article references like "Regulation (EO) 2024/0712" are fabricated for comedic effect. Real regulations are sometimes name-dropped (GDPR, AI Act, DSA, Ecodesign 2009/125/EC) for verisimilitude but their content is misrepresented for laughs.

Jean-Claude has no affiliation with the European Union, any of its institutions, or any actual public figures.

## Known feature ideas / TODO

- Real PDF generation for VAT invoices (currently downloads as `.txt`)
- More languages (Spanish, Polish — the EU has 24 official ones)
- Persistent Joy Quotient over time
- "Schrems III" easter egg

## License

MIT for the code. The satire is yours to enjoy responsibly.
