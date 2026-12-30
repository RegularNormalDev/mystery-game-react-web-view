// The whole app as one view: every screen, for one person against bots. An
// app puts it anywhere, and it fills the space it gets.
import type { ReactElement } from "react";

import { HomeScreen } from "./screens/home-screen.tsx";
import styles from "./styles/theme.module.css";

/**
 * @example
 * createRoot(element).render(<MysteryGame />);
 */
export function MysteryGame(): ReactElement {
  return (
    <div className={styles.theme}>
      <HomeScreen />
    </div>
  );
}
