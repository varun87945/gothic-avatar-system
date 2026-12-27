/*
 * Gothic Avatar System
 * Copyright © 2026 Varun.
 *
 * SPDX-License-Identifier: MIT
 * Original software source code; see the repository LICENSE for scope.
 */
export type Viseme = "A" | "I" | "U" | "E" | "O" | "rest";
export interface VisemeKeyframe {
  time: number; // seconds since utterance start
  viseme: Viseme;
}

