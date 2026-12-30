// The lint rules that keep the client closed and the hidden sets hidden, tried
// on code that breaks them: a rule that never fails would not be noticed.
import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { ESLint } from "eslint";

const LIMITS = ["no-restricted-imports", "no-restricted-syntax"];
const eslint = new ESLint();

/** @returns The limits this code breaks. */
async function brokenBy(code: string): Promise<readonly (string | null)[]> {
  const results = await eslint.lintText(`${code}\n`, {
    filePath: "src/tried-out.ts",
  });
  return results
    .flatMap(({ messages }) => messages.map(({ ruleId }) => ruleId))
    .filter((ruleId) => ruleId === null || LIMITS.includes(ruleId));
}

describe("a file of the app", () => {
  for (const [what, code] of [
    ["the engine", 'export { isInvalid } from "mystery-game-engine";'],
    ["the whole client", 'export * from "mystery-game-client";'],
    [
      "a file of the client",
      'export { text } from "../client-demo/src/shared/view/texts.ts";',
    ],
    [
      "a file of the package",
      'export { text } from "mystery-game-client/src/shared/view/texts.ts";',
    ],
  ] as const) {
    test(`may not import ${what}`, async () => {
      assert.deepEqual(await brokenBy(code), ["no-restricted-imports"]);
    });
  }

  for (const [how, code] of [
    ["by its name", "export const sets = (game) => game.session;"],
    ["taken apart", "export const sets = ({ session }) => session;"],
  ] as const) {
    test(`may not read the session ${how}`, async () => {
      assert.deepEqual(await brokenBy(code), ["no-restricted-syntax"]);
    });
  }

  test("may import the core and the texts", async () => {
    const code = [
      'export { lookAtGame } from "mystery-game-client/core";',
      'export { text } from "mystery-game-client/texts";',
    ].join("\n");
    assert.deepEqual(await brokenBy(code), []);
  });
});
