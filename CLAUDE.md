# CLAUDE.md

## Purpose

A beta app: the mystery game as React web views, for one person against bots. It does in a browser what the terminal client does in a terminal. Later apps (a web app with WebRTC, then Tauri and Capacitor) may reuse its views.

## The client link

`client-demo/` is a git submodule of `RegularNormalDev/mystery-game-client-demo-js` that follows its `main` branch, so this app builds on released versions only. It brings the engine, in `client-demo/engine/`.

- Read `client-demo/docs/core.md` before writing code that plays a game.
- Import only `mystery-game-client/core` and `mystery-game-client/texts`, never a file inside `client-demo/` and never the engine directly.
- `client-demo/` is read-only. Never change a file in it.
- The recorded commit moves only on purpose, in its own commit, to a commit of the client's `main`.

## Rules

- No game rules here. The engine decides every move, and the core says what happened. When the app needs a fact that the core does not give, do not work it out here: see below.
- Never show or log `game.session`: it holds every hidden set.
- Write short, plain English in code, comments, documents and pull requests.
- Read `src/CLAUDE.md` before writing or reviewing React code: how a view plays the game, meets its host and is tested.

## When something is missing or wrong

Stop, open an issue in the repository that must change, and tell the user. Never work around it here.

| Problem | Repository |
|---|---|
| The core lacks something or is wrong | `mystery-game-client-demo-js` |
| The engine plays a rule wrongly | `mystery-game-engine-js` |
| A rule is missing, ambiguous or contradictory | `mystery-game-prototype`, with the label `loophole` |

New features of the game start in the prototype, never in this app.

## Git flow

- `main` holds releases. `develop` integrates finished work. Never commit directly to either: GitHub refuses it.
- Branch from `develop`: `feature/<name>` for new work, `bugfix/<name>` for fixes.
- Push the branch and open a pull request into `develop`. The user merges it, always with a merge commit. Never merge it yourself.
- Release only when the user asks: a pull request from `develop` into `main`.
- Never bypass a hook with `--no-verify`.
- There is no AI review in this repository.
