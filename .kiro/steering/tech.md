---
inclusion: always
---

# Technology Stack

## Runtime
- Pure client-side: HTML5 + CSS3 + vanilla JavaScript (ES2020+)
- No build step required for the demo. Optional future bundling with Vite or esbuild is acceptable.
- Fonts loaded from Google Fonts (Share Tech Mono, Creepster, IBM Plex Mono). Fallback to system monospace.

## Visual System
- CSS custom properties for the phosphor / ectoplasm palette
- CSS animations only (no canvas for particles in v1 — DOM particles for simplicity and accessibility)
- CRT effects achieved with repeating linear gradients + radial vignette + box-shadow

## Architecture Principles
- Single responsibility modules inside app.js (boot, spirits, commands, rendering)
- Spirits are data + pure reply functions — easy to extend or replace with real LLM calls later
- Zero external runtime dependencies for the core séance

## Future Extension Points (MCP-ready)
- A local MCP server could expose "summon", "speak", "list-spirits" tools
- Property-based tests could verify that every spirit reply is non-empty and terminates

## Constraints Chosen for the Hackathon
- Must run by simply opening index.html or serving the folder with any static server
- Must look intentionally haunted even on a 1080p laptop
- Must demonstrate Kiro features without requiring the judge to install Kiro
