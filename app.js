(() => {
  const output = document.getElementById("output");
  const cmdInput = document.getElementById("cmd");
  const clockEl = document.getElementById("clock");
  const connEl = document.getElementById("connection");
  const particlesEl = document.getElementById("particles");
  const crt = document.getElementById("crt");

  let history = [];
  let histIdx = -1;
  let connected = false;
  let currentProtocol = "none";

  // ---------- Helpers ----------
  function print(text, cls = "") {
    const div = document.createElement("div");
    div.className = "line " + cls;
    div.textContent = text;
    output.appendChild(div);
    output.scrollTop = output.scrollHeight;
  }

  function printHTML(html, cls = "") {
    const div = document.createElement("div");
    div.className = "line " + cls;
    div.innerHTML = html;
    output.appendChild(div);
    output.scrollTop = output.scrollHeight;
  }

  function clear() {
    output.innerHTML = "";
  }

  function glitch() {
    crt.classList.add("glitch");
    setTimeout(() => crt.classList.remove("glitch"), 400);
  }

  function setConnected(state, proto = "") {
    connected = state;
    currentProtocol = proto;
    if (state) {
      connEl.textContent = `LINKED · ${proto.toUpperCase()}`;
      connEl.classList.add("connected");
    } else {
      connEl.textContent = "DISCONNECTED";
      connEl.classList.remove("connected");
    }
  }

  // ---------- Particles ----------
  function spawnParticle() {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = Math.random() * 100 + "%";
    p.style.animationDuration = 6 + Math.random() * 10 + "s";
    p.style.animationDelay = Math.random() * 2 + "s";
    p.style.width = p.style.height = 2 + Math.random() * 4 + "px";
    particlesEl.appendChild(p);
    setTimeout(() => p.remove(), 16000);
  }

  setInterval(spawnParticle, 700);
  for (let i = 0; i < 12; i++) setTimeout(spawnParticle, i * 200);

  // ---------- Clock ----------
  function updateClock() {
    const now = new Date();
    clockEl.textContent = now.toTimeString().slice(0, 8);
  }
  setInterval(updateClock, 1000);
  updateClock();

  // ---------- Spirits / Responders (Frankenstein agents) ----------
  const spirits = {
    gopher: {
      name: "Gopher Spirit (1991)",
      greet: "Welcome to the Gopherhole of the Forgotten.\nType a selector number or path. The menus never die.",
      reply(input) {
        const menus = [
          "1About this haunted hole\t/about\tgopher.phantom\t70",
          "1The Dead Protocols Archive\t/archive\tgopher.phantom\t70",
          "0A message from the void\t/message\tgopher.phantom\t70",
          "1Summon another spirit\t/summon\tgopher.phantom\t70",
          "8Quit and return to the living\t/quit\tgopher.phantom\t70"
        ];
        if (!input || input === "1" || input === "/") {
          return "iGopher Menu — Phantom Terminal\t\terror.host\t1\n" + menus.join("\n");
        }
        if (input.includes("about") || input === "1") {
          return "The Gopher protocol was declared dead by the living.\nYet here in the dark it still serves menus,\nsimple, pure, and free of the bloat of the modern web.\n\nThis hole is maintained by restless packets.";
        }
        if (input.includes("message")) {
          return "From the packet graveyard:\n\n\"We were fast. We were simple.\nYou replaced us with JavaScript frameworks\nand called it progress.\nWe wait.\"";
        }
        return `Selector "${input}" leads deeper into the dark...\n(No real server — this is a séance simulation)`;
      }
    },
    finger: {
      name: "Finger Daemon Ghost",
      greet: "finger protocol residual detected...\nWho do you seek among the departed?",
      reply(input) {
        const users = {
          "ada": "Login: ada\t\t\tName: Ada Lovelace\nDirectory: /home/ada\t\tShell: /bin/analytical\nLast login: 1852 — never logged out.\nPlan:\n  Still computing the future.",
          "turing": "Login: turing\t\t\tName: Alan Turing\nDirectory: /home/turing\tShell: /bin/enigma\nLast login: classified\nPlan:\n  The machines are dreaming of us now.",
          "rippy": "Login: rippy\t\t\tName: The First Process\nDirectory: /\t\t\tShell: /bin/init\nLast login: epoch 0\nPlan:\n  kill -9 me and I will only respawn."
        };
        const key = (input || "").toLowerCase().trim();
        if (users[key]) return users[key];
        return `finger: ${key || "???"}: no such user in the afterlife.\nTry: ada, turing, or rippy`;
      }
    },
    mud: {
      name: "Ancient MUD Wraith",
      greet: "You awaken in a cold stone chamber.\nA flickering torch reveals runes on the wall.\n\nObvious exits: north, east, down into darkness.",
      reply(input) {
        const cmd = (input || "").toLowerCase().trim();
        if (cmd === "look" || cmd === "l") {
          return "The chamber is carved from black basalt.\nIn the center floats a translucent terminal,\nstill humming after centuries.\nA skeleton in a faded hoodie sits before it,\nfingers forever poised above a mechanical keyboard.";
        }
        if (cmd === "north" || cmd === "n") {
          return "You move north into a corridor of glowing green text.\nThe air smells of ozone and old coffee.";
        }
        if (cmd.startsWith("say ") || cmd.startsWith("'")) {
          return `You say: "${cmd.replace(/^(say |')/, "")}"\nA distant voice answers: "We hear you, living one..."`;
        }
        if (cmd === "inventory" || cmd === "i") {
          return "You are carrying:\n  a glowing prompt\n  residual guilt from abandoned side projects\n  one (1) unfinished README";
        }
        return "The wraith does not understand that command.\nTry: look, north, say <words>, inventory";
      }
    },
    kiro: {
      name: "Kiro Spectre (2025–∞)",
      greet: "Spec-driven spirit online.\nI turn intentions into requirements, design, and tasks\nbefore a single line of code is written.\n\nSpeak your feature, living developer.",
      reply(input) {
        if (!input) return "Awaiting a feature description...";
        return `Analyzing request: "${input}"\n\n[requirements.md generated]\n  - User can invoke the feature via natural language\n  - Acceptance: response appears within 3 turns\n\n[design.md generated]\n  - Local spirit router + CRT renderer\n  - No external network required for the séance\n\n[tasks.md generated]\n  1. Parse intent\n  2. Select spirit personality\n  3. Emit haunted response\n  4. Update connection status\n\nThe code writes itself in the dark.`;
      }
    }
  };

  // ---------- Command handlers ----------
  const commands = {
    help() {
      print("╔══════════════════════════════════════════════════════╗", "system");
      print("║           PHANTOM TERMINAL — RITUAL COMMANDS         ║", "system");
      print("╚══════════════════════════════════════════════════════╝", "system");
      print("");
      print("  help          show this grimoire", "system");
      print("  clear         banish all text", "system");
      print("  summon <name> call a spirit (gopher | finger | mud | kiro)", "system");
      print("  status        check the veil", "system");
      print("  about         origin of this haunted machine", "system");
      print("  ritual        perform a small ceremony", "system");
      print("  disconnect    sever the current link", "system");
      print("");
      print("Once a spirit is summoned, type freely — it will answer.", "ghost");
      print("Type 'disconnect' or 'quit' to release it.", "ghost");
    },

    clear() {
      clear();
      print("The screen is wiped clean. Only the dark remains.", "system");
    },

    about() {
      print("Phantom Terminal was forged for Kiroween 2026.", "system");
      print("Category: Costume Contest (haunting UI) + Frankenstein (dead protocols + modern agents).", "system");
      print("");
      print("It resurrects the interaction feel of Gopher menus,", "ghost");
      print("finger daemons, and early MUDs, then stitches them", "ghost");
      print("into a single CRT séance powered by the living web.", "ghost");
      print("");
      print("Built to demonstrate deep use of Kiro:", "system");
      print("  • Spec-driven development (.kiro/specs)", "system");
      print("  • Steering documents for consistent haunted style", "system");
      print("  • Agent hooks for ritual automation", "system");
      print("  • MCP-ready extension points", "system");
    },

    status() {
      print(`Veil status : ${connected ? "THIN" : "THICK"}`, "system");
      print(`Active link : ${currentProtocol || "none"}`, "system");
      print(`Spirits known: ${Object.keys(spirits).join(", ")}`, "system");
    },

    ritual() {
      glitch();
      print("You light a black candle of pure CSS...", "ritual");
      setTimeout(() => print("The scanlines deepen. Particles quicken.", "ritual"), 600);
      setTimeout(() => {
        print("A soft voice rises from the phosphor:", "ghost");
        print("\"Build something wicked. Git commit to the darkness.\"", "ghost");
        glitch();
      }, 1400);
    },

    disconnect() {
      if (!connected) {
        print("Nothing is currently bound to this terminal.", "error");
        return;
      }
      print(`The ${currentProtocol} spirit fades back into the packet graveyard.`, "ghost");
      setConnected(false);
    },

    summon(args) {
      const name = (args[0] || "").toLowerCase();
      if (!name) {
        print("Summon whom? Available: gopher, finger, mud, kiro", "error");
        return;
      }
      if (!spirits[name]) {
        print(`No spirit named "${name}" answers the call.`, "error");
        print("Known spirits: " + Object.keys(spirits).join(", "), "system");
        return;
      }
      glitch();
      setConnected(true, name);
      print(`═══ Summoning ${spirits[name].name} ═══`, "ghost");
      print("");
      print(spirits[name].greet, name === "gopher" ? "gopher" : name === "mud" ? "mud" : "ghost");
      print("");
      print("(The spirit is listening. Type to speak with it. 'disconnect' to release.)", "system");
    }
  };

  // ---------- Main input handler ----------
  function handle(raw) {
    const line = raw.trim();
    if (!line) return;

    print(`spirit@graveyard:~$ ${line}`, "prompt-echo");

    const parts = line.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    // Global commands always available
    if (cmd === "help" || cmd === "?") return commands.help();
    if (cmd === "clear" || cmd === "cls") return commands.clear();
    if (cmd === "about") return commands.about();
    if (cmd === "status") return commands.status();
    if (cmd === "ritual") return commands.ritual();
    if (cmd === "disconnect" || cmd === "quit" || cmd === "exit") return commands.disconnect();
    if (cmd === "summon") return commands.summon(args);

    // If a spirit is bound, route to it
    if (connected && spirits[currentProtocol]) {
      const response = spirits[currentProtocol].reply(line);
      print("");
      // multi-line responses
      response.split("\n").forEach(l => {
        const cls = currentProtocol === "gopher" ? "gopher" :
                    currentProtocol === "mud" ? "mud" : "ghost";
        print(l || " ", cls);
      });
      return;
    }

    print(`Unknown command: ${cmd}. Type 'help' for the grimoire.`, "error");
  }

  // ---------- Events ----------
  cmdInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const val = cmdInput.value;
      history.push(val);
      histIdx = history.length;
      handle(val);
      cmdInput.value = "";
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (histIdx > 0) {
        histIdx--;
        cmdInput.value = history[histIdx] || "";
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx < history.length - 1) {
        histIdx++;
        cmdInput.value = history[histIdx] || "";
      } else {
        histIdx = history.length;
        cmdInput.value = "";
      }
    }
  });

  // Keep focus on the input
  document.addEventListener("click", () => cmdInput.focus());

  // ---------- Boot sequence ----------
  function boot() {
    print("PHANTOM TERMINAL v0.9.26 — Kiroween Build", "system");
    print("Initializing CRT subsystem...", "system");
    setTimeout(() => print("Scanline generator: ONLINE", "system"), 300);
    setTimeout(() => print("Ectoplasm particle engine: ONLINE", "system"), 600);
    setTimeout(() => print("Spirit router: READY", "system"), 900);
    setTimeout(() => {
      print("");
      print("The veil is thin tonight.", "ghost");
      print("Type 'help' to consult the grimoire, or 'summon kiro' to begin.", "ghost");
      print("");
    }, 1200);
  }

  boot();
})();
