// The link to the client: its two doors open from here.
import assert from "node:assert/strict";
import { describe, test } from "node:test";

import {
  isInvalid,
  lookAtGame,
  matchGame,
  startClientGame,
} from "mystery-game-client/core";
import { text } from "mystery-game-client/texts";

const SIZES = {
  globalSize: 10,
  finalAnswerSetSize: 3,
  playerCount: 4,
  playerSetSize: 1,
};
const BLOCKS = { position: 1, turnTime: null, responseTime: null };

describe("the link to the client", () => {
  test("the core starts a game", () => {
    const game = startClientGame(matchGame("ana", SIZES, BLOCKS), "ana", 0, 7);
    assert.ok(!isInvalid(game));
    const { facts } = lookAtGame(game, 0);
    assert.equal(facts.position, 1);
    assert.equal(facts.globalItemSet.length, 10);
  });

  test("the texts give the wording", () => {
    const line = text("finalAnswer.winner", { position: 2 });
    assert.equal(line, "Winner: player 2");
  });
});
