# Design — Phantom Terminal

## High-level Architecture

```
┌─────────────────────────────────────────────┐
│                 index.html                  │
│  (CRT shell + semantic structure)           │
└──────────────┬──────────────────────────────┘
               │
     ┌─────────▼─────────┐     ┌──────────────┐
     │    styles.css     │     │   app.js     │
     │  (visual system)  │     │ (behavior)   │
     └───────────────────┘     └──────┬───────┘
                                      │
                    ┌─────────────────┼─────────────────┐
                    │                 │                 │
              ┌─────▼─────┐    ┌──────▼──────┐   ┌──────▼──────┐
              │  Spirits  │    │  Commands   │   │  Renderer   │
              │  (data +  │    │  (router)   │   │  (print,    │
              │   reply)  │    │             │   │   glitch,   │
              └───────────┘    └─────────────┘   │   particles)│
                                                 └─────────────┘
```

## Key Components

### Spirit Registry
A plain object mapping name → { name, greet, reply(input) }.  
Each reply function is pure and returns a multi-line string.  
This makes the system trivially extensible and testable.

### Command Router
Global commands (`help`, `clear`, `summon`, `disconnect`, …) are handled first.  
If a spirit is currently bound, free text is delegated to that spirit.

### Visual Layer
- CSS handles the static CRT look (scanlines, vignette, glow, fonts)
- JS only manages dynamic particles and the occasional glitch class toggle
- No canvas or WebGL — keeps the surface area small and the file count low

## Data Flow for a Typical Interaction
1. User presses Enter
2. Input is echoed with a dim prompt class
3. Router decides global vs spirit path
4. Response lines are printed with the appropriate spirit color class
5. Scroll position is forced to bottom

## Extension Points Designed for Kiro / MCP
- New spirits can be added by extending the registry (a future MCP tool could register them at runtime)
- The print / glitch / setConnected functions form a small agent-callable surface
- Property-based tests can later assert that every spirit.reply always returns a non-empty string and never throws
