# Oh My Pi configuration

A portable copy of my OMP setup: a model/profile launcher, engineering rules,
commands, skills, and pinned plugin metadata. This is configuration, not an OMP fork.

```sh
ohMyPi -model=astra -type=research
```

Models: `luna`, `astra`, `sol`, `terra`, their `-github` variants, and `f2p`. Profiles:
`backend` (default), `frontend`, `research`, and `master`. Each model preset keeps all configured
roles on that model, including lightweight subagents. Explicit model overrides win.

For a short task with the `f2p` model and no profile resources, use
[limited LM Studio mode](bin/README.md#limited-lm-studio-mode): `ohMyPi -model=local`.

## Start here

1. Read the safety notes below.
2. Follow [installation and migration](docs/INSTALL.md).
3. Choose a [model and profile](profiles/README.md).

Already using OMP? [Set up the Titanium Ultraviolet theme and Powerline status bar](docs/INSTALL.md#theme-and-status-bar)
without replacing your models, permissions or plugins.

Find available workflows in the [quick reference](docs/README.md):
[commands](docs/COMMANDS.md), [skills](docs/SKILLS.md), and
[extensions and integrations](docs/EXTENSIONS.md).

## What lives where

| Component | Purpose |
| --- | --- |
| [bin](bin/README.md) | The `ohMyPi` launcher and its prerequisites |
| [profiles](profiles/README.md) | Model choices and per-profile skill and MCP allowlists |
| [agent](agent/README.md) | Native settings and shared engineering rules |
| [commands](docs/COMMANDS.md) | Five global workflows including PR review, developer documentation, and research reports |
| [skills](agent/skills/README.md) | Task-specific guidance and supporting references |
| [plugins](plugins/README.md) | Plugin versions, source pins, and preference files |
| [packages](docs/PACKAGES.md) | Optional runtimes and external integrations |
| [third-party notices](THIRD_PARTY_NOTICES.md) | Sources, licenses, and redistribution limits |

## Safety and privacy

- `agent/config.yml` uses `tools.approvalMode: yolo`. Tool calls do not require
  interactive approval. Review this setting before installation.
- Project-scoped Mnemopi recall and retention are enabled. Passive learning is
  enabled; extra post-stop capture turns are disabled. Recalled text can enter
  a cloud model's context. Local storage does not mean offline processing.
- `master` uses every enabled skill and MCP server without profile filters.
  The other profiles narrow the selection. None is a permission sandbox.
- Browser relay is enabled by default and can use your signed-in Chrome session.
  Set `PI_BROWSER_RELAY=0` for a launch to disable it; do not assume an isolated browser.
- Provider authentication, private MCP connections, local models, and executable
  dependencies need separate setup. Selecting a resource does not install it.
- This repository excludes credentials, histories, memories, databases, caches,
  browser profiles, machine-specific endpoints, and automatic QA consent.
  Never publish a complete `~/.omp` directory.

The public copy preserves portable behavior, not private workstation integrations.
See [installation](docs/INSTALL.md#public-copy-boundaries) for the differences.

## Updating this snapshot

Copy only reviewed configuration and complete portable skill support trees.
Keep the profile catalog and component guides in sync. Review licenses and scan
for private data before publishing; `.gitignore` cannot remove already tracked files.
