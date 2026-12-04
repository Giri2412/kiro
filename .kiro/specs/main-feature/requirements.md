# Requirements — Phantom Terminal Core Séance

## User Stories

### US-1: Immersive Boot
**As a** visitor  
**I want** the terminal to boot with atmospheric feedback  
**So that** I immediately feel I have crossed into a haunted space  

Acceptance:
- WHEN the page loads THE SYSTEM SHALL display a short boot sequence of system messages
- WHEN the boot finishes THE SYSTEM SHALL invite the user to type `help` or `summon`

### US-2: Command Grimoire
**As a** user  
**I want** a `help` command  
**So that** I can discover the available rituals  

Acceptance:
- WHEN the user types `help` or `?` THE SYSTEM SHALL list all global commands with short descriptions

### US-3: Spirit Summoning
**As a** user  
**I want** to summon named spirits  
**So that** I can interact with different dead-technology personalities  

Acceptance:
- WHEN the user types `summon <name>` and the name is known THE SYSTEM SHALL bind that spirit and print its greeting
- WHEN an unknown name is given THE SYSTEM SHALL list the known spirits
- WHEN a spirit is bound THE SYSTEM SHALL route subsequent free-text input to that spirit's reply function
- WHEN the user types `disconnect` / `quit` / `exit` THE SYSTEM SHALL release the spirit

### US-4: Visual Atmosphere
**As a** user  
**I want** persistent CRT and particle effects  
**So that** the experience remains haunting even during long sessions  

Acceptance:
- THE SYSTEM SHALL continuously render scanlines and a vignette
- THE SYSTEM SHALL spawn floating ectoplasm particles at a gentle rate
- THE SYSTEM SHALL apply a brief glitch animation on major state changes (summon, ritual)

### US-5: Offline & Zero-config
**As a** judge or visitor  
**I want** to open the project without installing anything  
**So that** evaluation is frictionless  

Acceptance:
- WHEN index.html is opened in a modern browser THE SYSTEM SHALL function completely
- THE SYSTEM SHALL require no API keys, accounts, or network calls for core features
