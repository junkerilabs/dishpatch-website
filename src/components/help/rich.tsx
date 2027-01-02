import { Fragment } from "react";

/** Text in which **two asterisks** mark a name on the screen. */
export function Rich({ text }: { text: string }) {
  return text.split("**").map((piece, index) => {
    const key = `${index}-${piece}`;
    return index % 2 === 1 ? (
      <strong key={key}>{piece}</strong>
    ) : (
      <Fragment key={key}>{piece}</Fragment>
    );
  });
}
