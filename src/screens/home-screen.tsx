// The screen a person sees first: what the game is.
import { useId } from "react";
import type { ReactElement } from "react";

import { WEB_TEXTS } from "../texts/web-texts.ts";
import styles from "./home-screen.module.css";

/**
 * @example
 * <HomeScreen />
 */
export function HomeScreen(): ReactElement {
  const titleId = useId();
  return (
    <section className={styles.screen} aria-labelledby={titleId}>
      <h1 className={styles.title} id={titleId}>
        {WEB_TEXTS.home.title}
      </h1>
      <p className={styles.goal}>{WEB_TEXTS.home.goal}</p>
    </section>
  );
}
