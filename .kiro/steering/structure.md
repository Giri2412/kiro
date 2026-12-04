---
inclusion: always
---

# Project Structure

```
phantom-terminal/
├── index.html              # Entry point — the CRT surface
├── styles.css              # All haunted visuals
├── app.js                  # Boot, spirits, command router, particles
├── LICENSE                 # MIT
├── README.md               # Full submission + Kiro write-up
├── .kiro/
│   ├── steering/           # Persistent product knowledge
│   │   ├── product.md
│   │   ├── tech.md
│   │   ├── structure.md
│   │   └── halloween.md    # Tone & voice rules
│   ├── specs/
│   │   └── main-feature/   # The séance experience itself
│   │       ├── requirements.md
│   │       ├── design.md
│   │       └── tasks.md
│   ├── hooks/              # Event-driven automation examples
│   │   └── post-save-lint.json
│   ├── settings/
│   │   └── mcp.json        # Example MCP configuration
│   └── skills/             # Placeholder for future custom skills
├── public/                 # Optional static assets
├── src/                    # Future modularization home
└── docs/                   # Additional write-ups
```

## Naming Conventions
- Files: kebab-case
- CSS custom properties: --phosphor, --ectoplasm, etc.
- JS: camelCase functions, clear separation of pure vs side-effect code

## Invariants
- The `.kiro` directory must never be added to .gitignore
- index.html, styles.css and app.js together must be sufficient for a working demo
