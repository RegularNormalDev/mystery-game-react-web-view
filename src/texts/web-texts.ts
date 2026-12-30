// The sentences that the terminal has no words for, or words only for typing.
// The rest come from "mystery-game-client/texts", and so do the names of the
// sets, so every client calls them the same.
import { text } from "mystery-game-client/texts";

export const WEB_TEXTS = Object.freeze({
  home: {
    title: "Mystery game",
    goal: `Find the hidden ${text("vocabulary.finalAnswerSet")} before the bots do.`,
  },
} as const);
