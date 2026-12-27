/*
 * Gothic Avatar System
 * Copyright © 2026 Varun.
 *
 * SPDX-License-Identifier: MIT
 * Original software source code; see the repository LICENSE for scope.
 */
export interface SpeechRequest {
  text: string;
  voice?: SpeechSynthesisVoice;
  rate?: number;
  pitch?: number;
}

