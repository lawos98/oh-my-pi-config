# Launcher

`ohMyPi.mjs` selects a model and role from [profiles/profiles.yml](../profiles/profiles.yml), then starts installed OMP.

```sh
bun bin/ohMyPi.mjs -model=luna -type=backend
bun bin/ohMyPi.mjs -model=luna -type=backend --inspect
```

Run these examples from the setup root. If you create an `ohMyPi` executable link on your PATH, use that name instead.

## Prerequisites

- Bun and `omp` on PATH.
- The configured model provider and its private authentication.
- Skills, plugins, and MCP integrations selected by the profile.
- An OMP CLI that supports `--config`, `--skills`, `--only-mcp` and `--extension`.
  The launcher does not import OMP source files.

## Behavior

The launcher combines global and profile-specific skills and MCP names.
`-type=master` omits both filters, leaving discovery to OMP. Its inspection
output shows `*` instead of enumerating installed skills and MCP servers.
OMP loads all five [commands](../docs/COMMANDS.md) from `agent/commands/`
globally. The launcher checks `global.commands` against this folder before launch.
Additional Markdown commands need no profile entry.

Each launch uses temporary settings and a status extension. The launcher removes these temporary files on exit. Plain `omp` does not apply this launcher's role filtering.
`--inspect` prints the plan and lists command files without starting OMP.
It does not check installed skills, MCP connections or provider access.
`--cwd` selects the project; `--config` adds a settings overlay. Use `--` before a prompt that resembles an option.

Browser relay is enabled by default and may operate your signed-in Chrome session.
Set `PI_BROWSER_RELAY=0 ohMyPi ...` to disable it for a launch. This is separate
from skill and MCP filtering.

## JetBrains terminals

When stdout is a terminal and `TERMINAL_EMULATOR=JetBrains-JediTerm`, standard
launches use fullscreen mode and the [JediTerm theme](../agent/themes/titanium-ultraviolet-jediterm.json)
so OMP can redraw after a resize. Explicit `--config` overlays take precedence.
Other terminals, redirected output, and limited local mode skip this adjustment.

## Limited LM Studio mode

Use `-model=local` for a short task without the usual profile resources.
Use `-model=f2p` instead if you need your normal skills, commands and MCP servers.

Start LM Studio at `http://127.0.0.1:1234` without authentication and load
the model named by `models.f2p.modelRoles.default` in `profiles/profiles.yml`.
The launcher reads the loaded instance's context length from `/api/v1/models`.
If it cannot find the instance or its context length, it stops before starting OMP.

```sh
ohMyPi -model=local --inspect
ohMyPi -model=local -p "Summarize the README"
```

`--inspect` prints the plan without contacting LM Studio. Omit `-p` to work
interactively. Local mode accepts one optional prompt and no extra `--config`.
It validates the profile name but does not load its resources.

The launcher uses a temporary agent directory and disables sessions, memory,
project rules, context files and normal extensions. The guard allows `read`,
`grep`, `glob` and `edit` for up to 20 calls or five minutes per task. It can stop
earlier on repeated work or if the initial prompt estimate exceeds half the
context window. **This is not a sandbox.** The model can edit files, and the
process inherits your environment. Use a trusted project and a loopback-only server.

## Limits

Filtering is not a security sandbox. Built-in, project and plugin commands remain
available. Restart after adding resources or changing projects.

Explicit extension, profile, and skill overrides are rejected; use plain `omp` for those. See [the profile guide](../profiles/README.md) for selections and precedence.
