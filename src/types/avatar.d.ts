/*
 * Gothic Avatar System
 * Copyright © 2026 Varun.
 *
 * SPDX-License-Identifier: MIT
 * Original software source code; see the repository LICENSE for scope.
 */
import { VRM } from "@pixiv/three-vrm";

export interface AvatarContext {
  vrm: VRM | null;
  setEmotions: (emotion: string) => void;
  triggerLipSync: (visemes: VisemeKeyframe[]) => void;
}

