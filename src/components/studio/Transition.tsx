"use client";

import { ViewTransition, type ComponentProps } from "react";
import { TOUCH, useMedia } from "./device";

/** Animated page changes on computers. On phones pages change at once, so a tap always feels answered. */
export function Transition({ enter, exit, share, update, ...rest }: ComponentProps<typeof ViewTransition>) {
  const touch = useMedia(TOUCH);
  const only = <T,>(value: T) => (touch ? "none" : value);
  return <ViewTransition {...rest} enter={only(enter)} exit={only(exit)} share={only(share)} update={only(update)} />;
}
