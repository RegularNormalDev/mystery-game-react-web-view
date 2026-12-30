// Runs the package in a page of its own, as another app would: only through
// its public entry.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { MysteryGame } from "mystery-game-react-web-view";

const element = document.getElementById("app");
if (element === null) {
  throw new Error('the page has no element with the id "app"');
}
createRoot(element).render(
  <StrictMode>
    <MysteryGame />
  </StrictMode>,
);
