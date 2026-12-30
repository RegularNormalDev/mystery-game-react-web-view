# src/CLAUDE.md

How to write the React code of the package. The root `CLAUDE.md` has the rules for the whole repository. What prettier, the compiler and ESLint already check is not here: read `eslint.config.js` for the limits, and never loosen one to make a file pass.

## Folders

| Folder     | What goes in it                                                                      |
| ---------- | ------------------------------------------------------------------------------------ |
| `game/`    | The only code that plays: the hook that owns the game, and what gives time and seeds |
| `screens/` | One screen per file, with its CSS module next to it                                  |
| `styles/`  | The theme                                                                            |
| `texts/`   | The words that the terminal does not have                                            |

A folder appears with its first file.

## Playing the game

- **The game changes in place.** `startClientGame` makes it, and `lookAtGame` and `sendClientMove` change it. Each new event is given only once, and StrictMode runs a render twice, so a call at the wrong time loses events.
- Call the three only from an event handler or when the countdown ends. Never call them in a render, a state initializer, a state updater, a reducer, or an effect that runs when a view appears.
- One hook in `game/` owns the game. It keeps `game` in a ref and the last `GameUpdate` in state. `game` never leaves `game/`, because it holds every hidden set: not as a prop, in a context, in state or in a log.
- That hook only connects the parts, so it stays in the limit of 20 lines. What starts a game or reads a `MoveResult` is a function next to it, and the countdown is a hook of its own. Give those functions the value they need, never the ref: React refuses a ref passed on in a render.
- Read the clock and draw the seed in `game/` only, each in one function that the hook receives. A test then gives its own. Delivery 5 of the game changes the form of the seed, so nothing else knows it.
- The countdown is an effect with a `setInterval` that asks `secondsLeft` and, at 0, calls `lookAtGame`: the engine then plays the turn. Never use one `setTimeout` for the whole time. It can end up to 1 ms early, the engine then sees time left, and the game stays stuck.

## Views

- A view gets `facts` and `events` as props and calls back with what the person chose. It shows what the core said and works out nothing about the game.
- Calculate a value while rendering. An effect is only for something outside React, such as a timer. Never copy a prop into state.
- No `memo`, `useMemo` or `useCallback` without a measurement that shows the need.
- The current screen is React state, one union with a member per screen. The address belongs to the app.
- A value with several shapes is a union told apart by one property, not a record of optional ones. A `switch` over it ends with a `default` that assigns the value to `never`, so a new event type does not compile until it is shown.
- Style with CSS modules and the variables of the theme. No other style library, and no inline style but for a value that is known only at run time.

## Ready for several people

Today one person plays against bots. Later apps will use these views for people on different machines, so:

- A view does not know where the game runs. On most machines there will be no `game`, only updates that come from another one.
- A view sends a move and does not wait for an answer: its callback returns nothing. The new facts, or the reason for a refusal, come back as props.
- Whether the person can act now is one prop, set in `game/` only. Today it is true until `facts.isGameOver`. With other people it will not be, and the core must then say it.

## The host

The host is what the app runs in: a browser, a phone or a desktop window.

- What only the host can do comes in as an optional prop of `MysteryGame`, such as `onClose`. Without the prop, the view does not show the button.
- Name the prop for what it does, never for the host: `onClose`, not `closeTauriWindow`. Export its type from `src/index.ts`.
- Data from outside is `unknown` until a type guard checks it, once, where it comes in.
- No network, camera or microphone code here. It belongs to the app.

## For everyone

- Use the element that HTML has for the job, such as `button` or `fieldset`, before a `role`.
- Everything works by touch and by keyboard. Nothing appears or works only on hover.
- Say what the bots did in one `aria-live="polite"` region, in the order it happened.
- With `prefers-reduced-motion: reduce`, nothing moves and nothing waits for an animation.
- Color is never the only sign of a state.

## Tests

- Put what decides or formats in a pure function in a `.ts` file, with a unit test. Node does not run `.tsx`.
- Test a screen in Playwright, as a person uses it: find things by role and name, never by a class.
- Every new screen gets the tests of `test/e2e/home.spec.ts`: it fits at each width, and axe finds nothing in both themes.
- A test of a game gives the seed and the time. It never waits for the real clock.
- A new lint limit gets a case in `test/unit/lint-limits.test.ts` that breaks it.
