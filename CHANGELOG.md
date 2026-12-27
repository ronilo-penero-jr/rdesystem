# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
See [`CLAUDE.md`](./CLAUDE.md#releases) for how releases are cut - this file
is where the "Release notes" step of that process writes its entry.

## [Unreleased]

## [0.1.0] - 2026-12-27

### Added

- Monorepo scaffold: pnpm workspaces + Turborepo.
- `@rde/tokens` - the tiered design token pipeline (Style Dictionary),
  primitive -> semantic, across brand x light/dark x comfortable/compact.
- `@rde/config-tailwind` - the shared Tailwind preset, every value a
  `var(--token)` reference.
- `@rde/core` - shared `cva` variant logic consumed by both render layers.
- `@rde/ui` - React web components (Tailwind + Radix UI), starting with
  `Button`.
- `@rde/ui-native` - React Native components (NativeWind), starting with
  `Button`, sharing `@rde/core`'s variants with `@rde/ui`.
- `apps/docs` - Storybook catalogue for `@rde/ui`, with a theme-switcher
  toolbar (brand x mode x density).
- `apps/example-native` - Expo app proving `@rde/ui-native` end to end.
- CI (`.github/workflows/ci.yml`): lint, typecheck, build on every push/PR
  to `main`.
- `CLAUDE.md`: architecture rules, pinned dependency versions with
  rationale, and the release process.

### Notes

- All packages remain `private: true` - nothing is published to a registry
  yet.
- No deployment pipeline exists yet; this release is a version and
  documentation milestone only.

[Unreleased]: https://github.com/ronilo-penero-jr/rdesystem/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/ronilo-penero-jr/rdesystem/releases/tag/v0.1.0
