# mystery-game-react-web-view

The mystery game as React web views: one person plays against bots, in a browser.

**Nothing to play yet.** This repository has its foundation only: the link to the game, the first view, and the checks.

It is a beta app. The rules of the game are not here: [`client-demo/`](https://github.com/RegularNormalDev/mystery-game-client-demo-js) plays the game through its core, and this app only draws it and passes on what the person chooses.

| Repository                                                                                     | What it gives                                     |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| [mystery-game-prototype](https://github.com/RegularNormalDev/mystery-game-prototype)           | Every rule, as pseudocode                         |
| [mystery-game-engine-js](https://github.com/RegularNormalDev/mystery-game-engine-js)           | The rules in TypeScript                           |
| [mystery-game-client-demo-js](https://github.com/RegularNormalDev/mystery-game-client-demo-js) | The core that apps build on                       |
| [mystery-game](https://github.com/RegularNormalDev/mystery-game)                               | All of them together, with their Docker sandboxes |

## Get the code

```sh
git clone --recurse-submodules https://github.com/RegularNormalDev/mystery-game-react-web-view.git
```

## Run it

Node 22.18 or later.

```sh
cd mystery-game-react-web-view
npm install          # also links the client and its engine, in client-demo/
npm start            # http://localhost:5173
npm start -- --host  # also for a phone on the same network
```

## Layout

| Path           | Contents                                                         |
| -------------- | ---------------------------------------------------------------- |
| `src/`         | The package: the views, and `index.ts`, all that an app imports  |
| `app/`         | A page that runs the package here, as another app would          |
| `test/`        | `unit/` runs in Node, `e2e/` in Chromium at 360, 768 and 1280 px |
| `client-demo/` | The client, as a submodule: its core plays the game              |

The package is TypeScript source, with no build step, and React is a peer dependency.

## Tests

```sh
npm run check                    # formatting, types, lint, duplicates and unit tests
npx playwright install chromium  # once
npm run test:e2e
```
