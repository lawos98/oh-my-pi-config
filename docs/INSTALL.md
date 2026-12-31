# Install or update

This repository does not install OMP, authenticate providers, start services,
or install plugins. Review executable skills and third-party notices before use.

## Prerequisites

- Bun and the [OMP CLI](../bin/README.md#prerequisites) on `PATH`. Standalone
  OMP installations work without a Bun global package directory.
- Provider access for the selected model, or a configured LM Studio connection for `f2p`.
- A Nerd Font for the configured terminal symbols.
- Separate setup for the plugins and optional runtimes in [PACKAGES.md](PACKAGES.md).

## Fresh installation

Clone and review the repository first:

```sh
git clone https://github.com/lawos98/oh-my-pi-config.git
cd oh-my-pi-config
```

Review `agent/config.yml` before copying it. It enables automatic tool approval,
project memory, and passive learning. No installation-specific QA consent is included.
Browser relay is enabled and may use your signed-in Chrome session. Set
`PI_BROWSER_RELAY=0` when launching to disable the relay. Automatic OMP updates
are enabled; review that setting if you need a pinned runtime.

The following copy is for a destination that does **not** already exist. If you
already use OMP, follow the update section instead.

```sh
(
  set -eu
  test ! -e "$HOME/.omp"
  test ! -L "$HOME/.omp"
  mkdir "$HOME/.omp"
  cp -a bin profiles agent plugins docs README.md THIRD_PARTY_NOTICES.md "$HOME/.omp/"
)
```

The copied plugin locks describe the snapshot; they do not install or register
plugins. Follow the [plugin guide](../plugins/README.md), and configure provider
connections locally. Keep credentials outside the checkout.

Create a launcher link only if the target is free and `~/.local/bin` is on `PATH`:

```sh
mkdir -p "$HOME/.local/bin"
ln -s "$HOME/.omp/bin/ohMyPi.mjs" "$HOME/.local/bin/ohMyPi"
```

`ln` refuses an existing destination. Do not replace an unrelated launcher.

## Update an existing setup

1. Stop OMP. Save a private backup of the files and directories you plan to replace.
   Backups may contain credentials and session data; never commit them.
2. Compare the current configuration with this checkout. Merge `agent/config.yml`
   and rule files deliberately; do not overwrite unrelated preferences.
3. Update `bin/`, `profiles/`, `agent/themes/`, the five files in `agent/commands/` and the reviewed
   skill trees with their support files. Merge local edits from
   `profiles/commands/research-report.md` into `agent/commands/research-report.md`
   before retiring the old copy. List the five required commands once under
   `global.commands` in `profiles.yml`. Remove per-profile command lists and keep
   `research-writing` in `global.skills`.
4. Merge the GitNexus entry from `agent/mcp.json` into local MCP configuration.
   Do not replace private connections with the public example.
5. Review plugin changes separately. Retired packages are not uninstalled by copying
   metadata, and a lock file is not the destination's installed-plugin registry.
6. Restart OMP and inspect the chosen model/profile.

### Retired paths

After backing up and updating any shell aliases, remove these old snapshot paths
from the installed setup if they still contain the repository's retired versions:

- `profiles/f2p.yml`, `p2w.yml`, `p2w-codex.yml`, and `p2w-codex-max.yml`:
  replaced by `profiles/profiles.yml` through `ohMyPi`.
- `profiles/commands/research-report.md`: now global. Remove the old directory
  only if it is empty.
- `agent/commands/arena.md`: retired. OMP still loads old files in `agent/commands/`.
- Retired skill directories: compare the previous snapshot's `agent/skills/`
  with this checkout. Copying over an installation leaves retired skills and
  obsolete support files in place. Reconcile local changes before removing them.
- `agent/commands/self-review.md`: replaced by `/pr-review` without an argument.
- `agent/commands/create-skill.md`: no longer selected; request skill authoring explicitly.
- `agent/behavior-control/config.json` and `plugins/quotas.json`: retired plugin preferences.
- `agent/managed-skills/service-documentation/`: moved, with all support files, to
  `agent/skills/service-documentation/`. Reconcile any local edits before removing
  the old copy; do not leave duplicate skill entrypoints.

Replace `-type=ux` and `-type=pm` in aliases and scripts. Choose `frontend` for
interface work, `research` for analysis, or `backend` for service work.
Do not remove unrelated or locally customized files. To undo a migration, stop
OMP and restore the backed-up paths, removing newly introduced paths as needed.
Configuration rollback does not undo external actions, model calls, or plugin installs.

## Theme and status bar

A fresh installation includes the theme and status bar. Select a Nerd Font in
your terminal so the icons and Powerline separators render correctly.

To copy only the appearance into an existing installation, stop OMP and back up
`~/.omp/agent/config.yml` and any existing theme file. Run these commands from
the checkout root:

```sh
mkdir -p "$HOME/.omp/agent/themes"
cp -i agent/themes/titanium-ultraviolet.json agent/themes/titanium-ultraviolet-jediterm.json "$HOME/.omp/agent/themes/"
```

Print the appearance settings from the [shared configuration](../agent/config.yml):

```sh
bun -e '
  const { theme, symbolPreset, composer, statusLine } =
    Bun.YAML.parse(await Bun.file("agent/config.yml").text());
  console.log(Bun.YAML.stringify({ theme, symbolPreset, composer, statusLine }));
'
```

Merge the printed keys into `~/.omp/agent/config.yml` at the top level. Replace
matching keys rather than appending duplicates. Do not overwrite the entire file.

- **Theme:** `theme.dark` selects [Titanium Ultraviolet](../agent/themes/titanium-ultraviolet.json).
  `theme.light` selects `obsidian`. To use the purple palette in both modes,
  set both values to `titanium-ultraviolet`.
- **JetBrains:** The [launcher](../bin/README.md#jetbrains-terminals) selects the JediTerm variant automatically for interactive JediTerm sessions.
- **Status bar:** `statusLine` uses a custom Powerline layout with embedded context.
  `leftSegments` controls the order of the model, mode, project path, Git state,
  usage, PR, context and cost indicators. `rightSegments` puts the session name
  on the right. Reorder or remove entries to fit a narrower terminal.
- **Input:** `composer` uses the band layout and shows the token rate.
  The [compact Tersio footer](../plugins/README.md#setup-and-safety) is optional.
  The theme and status bar do not require Tersio.

Restart OMP in a Git checkout. Check the model, path and Git indicators.
If separators appear as boxes, check the terminal font. If the purple palette
is missing, check the active light or dark mode and the theme filename.

## Verify profile selection

```sh
ohMyPi -model=astra -type=research --inspect
ohMyPi -model=luna -type=backend --inspect
ohMyPi -type=master --inspect
```

All three examples should list the [five commands](COMMANDS.md) in `fileCommands`,
including `research-report`. The first two include `research-writing` in `skills`.
`master` shows `["*"]` for both `skills` and `mcpServers`.
`unavailableCommands` should be empty. Inspection does not start OMP, discover
installed skills, authenticate providers or connect to MCP servers.
## Public-copy boundaries

- Private MCP definitions and internal runbooks are not exported.
- Private server selections are removed from the public profile catalog. Optional
  public/local integrations still require connection setup on the destination.
- Existing generic public skill adaptations may differ from local company guidance.
- Auth, histories, memories, databases, browser state, generated output, installed
  dependencies, and per-machine consent are excluded.
- Native memory settings are included; existing memory contents are not.

The root `.gitignore` is an allowlist, not a secret scanner. Review every proposed
publication, including text and assets inside allowed directories.
