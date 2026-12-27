/*
 * Gothic Avatar System
 * Copyright © 2026 Varun.
 *
 * SPDX-License-Identifier: MIT
 * Original software source code; see the repository LICENSE for scope.
 */
export function enableSpringBones(vrm: VRM) {
  if (!vrm?.springBoneManager) return;
  vrm.springBoneManager.setVisible(true);
}

