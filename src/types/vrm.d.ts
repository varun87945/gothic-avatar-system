/*
 * Gothic Avatar System
 * Copyright © 2026 Varun.
 *
 * SPDX-License-Identifier: MIT
 * Original software source code; see the repository LICENSE for scope.
 */
declare module "@pixiv/three-vrm" {
  import { GLTF } from "three/examples/jsm/loaders/GLTFLoader";
  export class VRM extends GLTF {
    humanoid?: any;
    expressionManager?: any;
    springBoneManager?: any;
    blendShapeProxy?: any;
    // further properties are intentionally omitted for brevity
  }
}

