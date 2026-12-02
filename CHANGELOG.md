# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.7.4] - 2026-12-02

### Added

- Agent guidance directs configuration changes to the installed README and preserves existing approval requirements.

## [0.7.3] - 2026-12-01

### Changed

- Add a required-check CI gate that permits documentation-only pull requests without tests or version bumps.

## [0.7.2] - 2026-11-29

### Fixed

- Keep Ctrl+' navigation working while Caps Lock or Num Lock is on. Parse the Kitty modifier field for lock bits instead of comparing the input against a fixed string. Consume release events without navigating. Update the shortcut check in `docs/kitty-security-checks.md`.

## [0.7.1] - 2026-11-29

### Fixed

- Restore Ctrl+' navigation and leave Ctrl+` available for code-block copying. Correct the widget hint and add a regression test for the shortcut conflict.

## [0.7.0] - 2026-11-22

### Changed

- Render the status widget as two groups: focus-checked Kitty peers and `[ext]` peers. `⏳` counts input requests and `✓` counts completions. Empty groups are omitted. The widget counts other sessions only.
- Use a green circle when the Kitty group has a completion and an orange circle when only the `[ext]` group has one. Green wins when both groups have completions. Input-only lines keep the accent circle.
- Show peer counts without navigation. The ``[ctrl+`]`` hint and key handling require navigation capability and at least one Kitty peer.
- Publish a `focus_check` state flag after a successful focus check. Older files without it count as ext, so a session without focus checking never appears as a green Kitty completion.
- Change the shortcut hint to ``[ctrl+`]``. Ctrl+' remains an alias.
- Clear an ext completion on a new run or session exit, not on a visit.

### Fixed

- Truncate the widget line to the terminal width with pi-tui's `truncateToWidth`. A narrow pane no longer exceeds the renderer's width limit.

## [0.6.0] - 2026-11-11

### Added

- Show blocking extension dialogs as input requests through Pi's native `ui_prompt_start` and `ui_prompt_end` events. This includes `pi-questions` without tool-specific integration.
- Show compact input and completion counts with a bracketed shortcut hint, such as `◇ 1 input · 2 done  [ctrl+' switch]`. Prioritize input requests when cycling Kitty panes.
- Test native prompt-event spans through installed Pi, including overlapping dialogs and failure cleanup.

### Changed

- Keep input waiting independent of agent activity and completion acknowledgment. Visiting a pane does not clear an open question.
- Require Pi 1.5.2 or newer. Keep older completion-state files readable and add an optional `waiting` flag.
- Replace runtime-state files atomically and remove input handlers during shutdown or session replacement.
- Use the extension-only module profile and Node CI. Keep completion alerts and the local Ctrl+' shortcut on macOS and Linux.

### Removed

- Remove the native macOS app, Rust sources, app build scripts, native checks, and menu bar shortcut.
- Remove app IPC, assistant-response previews, Git project labels, and pane-title collection. Existing installed apps and build output require manual removal.

## [0.5.1] - 2026-11-10

### Fixed

- Use TypeScript runtime helpers so `/reload` refreshes imported logic instead of retaining cached JavaScript helpers. Keep the companion app behavior and IPC protocol unchanged.

## [0.5.0] - 2026-11-03

### Added

- Cross-session pending awareness: each reporting Pi session publishes a one-line state file under `$XDG_STATE_HOME/pi-watch/sessions/`. The file holds the version, the pid, the pending flag, and the Kitty window id. A session removes its file on shutdown, and a pid-liveness probe sweeps stale files. A reporting session shows `◇ N done elsewhere — ctrl+' switch` above the editor while N other sessions await inspection. The extension consumes ctrl+' (legacy BEL and Kitty-protocol CSI forms) only while other sessions await, and focuses the next one with `kitty @ focus-window`. This is extension-local: no notifications, popups, global grabs, or report changes.
- A session clears its pending state on a new prompt, on shutdown, or when a heartbeat sees its pane change from unfocused to focused. A pane that was already focused when its run ended stays pending until you leave and return.

## [0.4.0] - 2026-10-28

### Added

- Response previews in session submenus, accessible with Right Arrow. Previews contain bounded beginning and ending fragments and stay in memory only.
- Optional debug diagnostics for report delivery and preview availability, without response text.

### Changed

- Response submenus show only preview text, without a heading or navigation action.

## [0.3.0] - 2026-10-28

### Added

- Global Cmd+Shift+' shortcut to open the menu, with plain digits 1–9 for navigable unseen completions.
- Optional `PI_WATCH_DEBUG=1` stderr logging for shortcut delivery and menu tracking, without session content.
- A completion section before the project groups. Menu rows and navigation targets remain fixed while the menu is open.

### Changed

- The menu bar shows `π N` for unseen completions, `π ●` for working sessions without unseen completions, and `π` otherwise.
- Idle session details remain in the dropdown instead of menu bar statistics.

### Fixed

- Repeated shortcut presses no longer open nested menus that each require Escape to dismiss.

## [0.2.0] - 2026-10-28

### Added

- Standard Pi package manifest, license, community files, contribution guidance, and security documentation.
- Node tests, package-content checks, shared-version validation, and an optional installed-Pi loader check.
- Node CI, macOS native CI, and the source-only version-tagging workflow.
- Explicit source-build, installation, removal, compatibility, and manual desktop-check instructions.

### Changed

- Adopted the control plane's extension-with-companion-app standard and removed the experimental classification.
- Moved the reporting entry point to `extensions/watch/index.ts`, extension logic to root `src/`, and Node tests to root `test/`.
- Moved native sources, Cargo files, and app resources under `apps/macos/`, retaining root Make commands and output directories.
- Aligned extension, Cargo, lockfile, and bundle versions at `0.2.0` without changing IPC protocol 1 or current session-monitoring behavior.
- Added native formatting, linting, tests, and bundle checks to full control-plane readiness on macOS.

[Unreleased]: https://github.com/datfinesoul/pi-watch/compare/v0.6.0...HEAD
[0.6.0]: https://github.com/datfinesoul/pi-watch/compare/v0.5.1...v0.6.0
[0.5.1]: https://github.com/datfinesoul/pi-watch/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/datfinesoul/pi-watch/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/datfinesoul/pi-watch/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/datfinesoul/pi-watch/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/datfinesoul/pi-watch/releases/tag/v0.2.0
