# Phantom Terminal

**Kiroween 2026** · Costume Contest (+ Frankenstein DNA)

> Build something wicked and git commit to the darkness.

A haunted CRT séance that resurrects dead interaction styles (Gopher menus, finger protocol, classic MUDs) and stitches them into a single modern browser experience driven by simulated multi-agent spirits.

Open `index.html` — no build step, no accounts, no API keys.

---

## Live Demo

Simply open `index.html` in any modern browser, or serve the folder:

```bash
npx serve .
# or
python -m http.server 8080
```

Then type `help` or `summon kiro`.

---

## Categories & Why This Project

| Category | How Phantom Terminal fits |
|----------|---------------------------|
| **Costume Contest** | The entire product *is* the haunted UI. Scanlines, phosphor glow, ectoplasm particles, glitch on ritual, gothic + terminal typography, second-person atmosphere. The visual design is not decoration — it *is* the experience. |
| **Frankenstein** | Gopher (1991) + Finger + MUD parser + modern reactive DOM + agent-style spirit router, all living in one CRT. Incompatible eras forced to speak to each other. |

Primary submission category: **Costume Contest**.

---

## Features

- Full CRT aesthetic (scanlines, vignette, phosphor, custom fonts)
- Floating ectoplasm particle system
- Four distinct spirits with different interaction languages:
  - **Gopher** — classic hierarchical menus
  - **Finger** — Unix user lookup of the departed
  - **MUD Wraith** — second-person text adventure
  - **Kiro Spectre** — answers in requirements → design → tasks form
- Command history (↑/↓), ritual glitch effect, live clock, connection status
- Completely offline after first font load

---

## How Kiro Was Used (Judges — read this)

This project was developed with a strict **spec-driven** discipline that mirrors Kiro’s own workflow. The entire `.kiro` directory is intentional and committed.

### 1. Spec-driven development
Before any substantial code was written, the feature lived as three files:

- `.kiro/specs/main-feature/requirements.md` — user stories + acceptance criteria in near-EARS form
- `.kiro/specs/main-feature/design.md` — architecture, component boundaries, data flow
- `.kiro/specs/main-feature/tasks.md` — ordered, checkable implementation plan

Every major piece of the app (boot sequence, spirit router, particle system, command set) maps back to a checked task that itself traces to a requirement.

### 2. Steering documents
Four always-included steering files keep tone and architecture consistent:

- `product.md` — purpose, audience, success criteria, out-of-scope
- `tech.md` — stack decisions and constraints
- `structure.md` — directory layout and naming invariants
- `halloween.md` — voice, color, and “slightly wrong” rules that every new string must obey

These files act as the permanent system prompt for any future Kiro (or human) session on this repo.

### 3. Agent hooks
`.kiro/hooks/post-save-lint.json` defines a `PostFileSave` hook that asks the agent to re-validate haunted tone, CRT invariants, and spirit shape whenever HTML/CSS/JS/Markdown is saved. This is the pattern Kiro encourages for continuous quality without leaving the flow.

### 4. MCP readiness
`.kiro/settings/mcp.json` shows how a future `phantom-spirits` MCP server (and a filesystem server) would be registered. The spirit registry in `app.js` was deliberately designed as a pure data + function table so an MCP tool can list or invoke spirits without rewriting the UI.

### 5. Surfaces & workflow
The project was shaped so it works equally well in:

- Kiro IDE (spec panel + steering + hooks)
- Kiro CLI / Crew (the same `.kiro` folder is portable)
- Plain browser (the deliverable judges actually open)

No vibe-coding of the core experience — every feature went through the requirements → design → tasks loop first.

---

## Repository Requirements Checklist

- [x] Public GitHub repository (push this folder)
- [x] Open-source license visible (MIT — see `LICENSE`)
- [x] Complete source, assets, and run instructions
- [x] `/.kiro` directory present and **not** in `.gitignore`
- [x] Working application (open `index.html`)
- [x] Clear description of features
- [x] Write-up of Kiro usage (this README section)

---

## Quick Start for Judges

```bash
git clone https://github.com/Giri2412/kiro
cd kiro
# just open it
open index.html          # macOS
xdg-open index.html      # Linux
start index.html         # Windows
```

Type:

```
help
summon gopher
1
summon mud
look
summon kiro
build a haunted todo list
ritual
```

---

## Project Structure

```
kiro/
├── index.html
├── styles.css
├── app.js
├── LICENSE
├── README.md
└── .kiro/
    ├── steering/
    ├── specs/main-feature/
    ├── hooks/
    └── settings/mcp.json
```

---

## License

MIT — see `LICENSE`.

---

*Built in the spirit of Kiroween 2026. The dead protocols are listening.*
