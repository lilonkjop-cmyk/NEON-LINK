(() => {
'use strict';
// Single source of truth for all fixed campaign levels 1–40. Handcrafted levels 1–10 override legacy snapshots.
// Levels 21–30 are exact approved V3 Preview snapshots (session 0MF3CFM; chosen variants 1,3,4,3,4,3,3,4,1,2 for 21–30; variant 1 for 31–35 (session 0MF3CFM)).
// Reconstructed with V3 Preview blob d43f115bd96ec8defac273e3ebed331b33b94952 and V3 core 1e4991f672c6c08be31226dd592e721458e79d16.
const levels=[
  {
    "id": 1,
    "cols": 6,
    "rows": 4,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-1|V3|0|0|v3top|0|17",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "source",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 2
      },
      {
        "x": 3,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "target",
        "endpointShape": "single",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 2,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 5,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 0,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 0
      },
      "targets": [
        {
          "x": 5,
          "y": 0
        }
      ],
      "falseBranches": [],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 0,
      "emptyCount": 4,
      "wallCount": 0,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 4,
        "actual": 4
      },
      "quality": {
        "difficulty": 26,
        "interactionLoad": 6,
        "readability": 68,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 1,
      "cycles": 0,
      "branchLengths": [],
      "scrambled": 2,
      "rotatable": 18,
      "emptyCount": 4,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 2,
        "rotatableTiles": 18,
        "corners": 10,
        "tees": 0,
        "branchLengths": [],
        "signalPathLengths": [
          19
        ],
        "averageSignalPath": 19,
        "longestSignalPath": 19,
        "emptyCells": 4,
        "walls": 0,
        "density": 0.833,
        "estimatedDifficulty": 26,
        "interactionLoad": 6,
        "readability": 68
      }
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 1,
        "walls": 0,
        "empties": 4,
        "portals": 0,
        "cells": 24
      }
    },
    "world": 0
  },
  {
    "id": 2,
    "cols": 6,
    "rows": 4,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-2|V3|3|0|v3top|0|4",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 2,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 3,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 4,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 5,
        "y": 1,
        "t": "target",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 0,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 3,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 3,
        "t": "source",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 5,
        "y": 3,
        "t": "empty"
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 3
      },
      "targets": [
        {
          "x": 5,
          "y": 1
        }
      ],
      "falseBranches": [],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 0,
      "emptyCount": 4,
      "wallCount": 0,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 4,
        "actual": 4
      },
      "quality": {
        "difficulty": 28,
        "interactionLoad": 8,
        "readability": 68,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 1,
      "cycles": 0,
      "branchLengths": [],
      "scrambled": 3,
      "rotatable": 18,
      "emptyCount": 4,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 3,
        "rotatableTiles": 18,
        "corners": 12,
        "tees": 0,
        "branchLengths": [],
        "signalPathLengths": [
          19
        ],
        "averageSignalPath": 19,
        "longestSignalPath": 19,
        "emptyCells": 4,
        "walls": 0,
        "density": 0.833,
        "estimatedDifficulty": 28,
        "interactionLoad": 8,
        "readability": 68
      }
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 1,
        "walls": 0,
        "empties": 4,
        "portals": 0,
        "cells": 24
      }
    },
    "world": 0
  },
  {
    "id": 3,
    "cols": 6,
    "rows": 4,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-3|V3|2|0|v3top|0|20",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 0,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 1,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 1,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 3,
        "t": "source",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 3,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 5,
        "y": 3,
        "t": "target",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 3
      },
      "targets": [
        {
          "x": 5,
          "y": 3
        }
      ],
      "falseBranches": [],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 0,
      "emptyCount": 2,
      "wallCount": 0,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 4,
        "actual": 2
      },
      "quality": {
        "difficulty": 33,
        "interactionLoad": 13,
        "readability": 65,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 1,
      "cycles": 0,
      "branchLengths": [],
      "scrambled": 5,
      "rotatable": 20,
      "emptyCount": 2,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 5,
        "rotatableTiles": 20,
        "corners": 14,
        "tees": 0,
        "branchLengths": [],
        "signalPathLengths": [
          21
        ],
        "averageSignalPath": 21,
        "longestSignalPath": 21,
        "emptyCells": 2,
        "walls": 0,
        "density": 0.917,
        "estimatedDifficulty": 33,
        "interactionLoad": 13,
        "readability": 65
      }
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 1,
        "walls": 0,
        "empties": 2,
        "portals": 0,
        "cells": 24
      }
    },
    "world": 0
  },
  {
    "id": 4,
    "cols": 6,
    "rows": 4,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-4|V3|0|0|v3top|0|43",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 4,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 5,
        "y": 0,
        "t": "target",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "source",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 2,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 1,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 0,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 3,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 0,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 1
      },
      "targets": [
        {
          "x": 5,
          "y": 0
        }
      ],
      "falseBranches": [],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 0,
      "emptyCount": 3,
      "wallCount": 0,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 4,
        "actual": 3
      },
      "quality": {
        "difficulty": 35,
        "interactionLoad": 19,
        "readability": 67,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 1,
      "cycles": 0,
      "branchLengths": [],
      "scrambled": 8,
      "rotatable": 19,
      "emptyCount": 3,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 8,
        "rotatableTiles": 19,
        "corners": 11,
        "tees": 0,
        "branchLengths": [],
        "signalPathLengths": [
          20
        ],
        "averageSignalPath": 20,
        "longestSignalPath": 20,
        "emptyCells": 3,
        "walls": 0,
        "density": 0.875,
        "estimatedDifficulty": 35,
        "interactionLoad": 19,
        "readability": 67
      }
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 1,
        "walls": 0,
        "empties": 3,
        "portals": 0,
        "cells": 24
      }
    },
    "world": 0
  },
  {
    "id": 5,
    "cols": 6,
    "rows": 4,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-5|V3|1|0|v3top|0|24",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 5,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 2,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 5,
        "y": 2,
        "t": "target",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 3,
        "t": "source",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 3
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 3
      },
      "targets": [
        {
          "x": 5,
          "y": 2
        }
      ],
      "falseBranches": [],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 0,
      "emptyCount": 3,
      "wallCount": 0,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 4,
        "actual": 3
      },
      "quality": {
        "difficulty": 37,
        "interactionLoad": 21,
        "readability": 67,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 1,
      "cycles": 0,
      "branchLengths": [],
      "scrambled": 9,
      "rotatable": 19,
      "emptyCount": 3,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 9,
        "rotatableTiles": 19,
        "corners": 13,
        "tees": 0,
        "branchLengths": [],
        "signalPathLengths": [
          20
        ],
        "averageSignalPath": 20,
        "longestSignalPath": 20,
        "emptyCells": 3,
        "walls": 0,
        "density": 0.875,
        "estimatedDifficulty": 37,
        "interactionLoad": 21,
        "readability": 67
      }
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 1,
        "walls": 0,
        "empties": 3,
        "portals": 0,
        "cells": 24
      }
    },
    "world": 0
  },
  {
    "id": 6,
    "cols": 6,
    "rows": 4,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-6|V3|0|0|v3top|0|2",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "stub",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 0,
        "t": "tee",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 5,
        "y": 0,
        "t": "target",
        "endpointShape": "single",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 5,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 2,
        "t": "source",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 2,
        "y": 2,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 3,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 2,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 2
      },
      "targets": [
        {
          "x": 5,
          "y": 0
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 0,
              "y": 0
            },
            {
              "x": 1,
              "y": 0
            },
            {
              "x": 2,
              "y": 0
            },
            {
              "x": 3,
              "y": 0
            },
            {
              "x": 4,
              "y": 0
            }
          ],
          "length": 4
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 1,
      "emptyCount": 4,
      "wallCount": 0,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 4,
        "actual": 4
      },
      "quality": {
        "difficulty": 35,
        "interactionLoad": 18,
        "readability": 68,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 1,
      "cycles": 0,
      "branchLengths": [
        4
      ],
      "scrambled": 8,
      "rotatable": 17,
      "emptyCount": 4,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 8,
        "rotatableTiles": 17,
        "corners": 9,
        "tees": 1,
        "branchLengths": [
          4
        ],
        "signalPathLengths": [
          15
        ],
        "averageSignalPath": 15,
        "longestSignalPath": 15,
        "emptyCells": 4,
        "walls": 0,
        "density": 0.833,
        "estimatedDifficulty": 35,
        "interactionLoad": 18,
        "readability": 68
      }
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 1,
        "walls": 0,
        "empties": 4,
        "portals": 0,
        "cells": 24
      }
    },
    "world": 0
  },
  {
    "id": 7,
    "cols": 6,
    "rows": 4,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-7|V3|0|0|v3top|0|3",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 4,
        "y": 0,
        "t": "corner",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 5,
        "y": 0,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "tee",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 3
      },
      {
        "x": 5,
        "y": 1,
        "t": "stub",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 0,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 5,
        "y": 2,
        "t": "target",
        "endpointShape": "single",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 3,
        "t": "source",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 5,
        "y": 3,
        "t": "empty"
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 3
      },
      "targets": [
        {
          "x": 5,
          "y": 2
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 5,
              "y": 1
            },
            {
              "x": 5,
              "y": 0
            },
            {
              "x": 4,
              "y": 0
            },
            {
              "x": 4,
              "y": 1
            },
            {
              "x": 3,
              "y": 1
            },
            {
              "x": 3,
              "y": 0
            },
            {
              "x": 2,
              "y": 0
            },
            {
              "x": 1,
              "y": 0
            },
            {
              "x": 0,
              "y": 0
            },
            {
              "x": 0,
              "y": 1
            }
          ],
          "length": 9
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 1,
      "emptyCount": 4,
      "wallCount": 0,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 4,
        "actual": 4
      },
      "quality": {
        "difficulty": 34,
        "interactionLoad": 18,
        "readability": 68,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 1,
      "cycles": 0,
      "branchLengths": [
        9
      ],
      "scrambled": 8,
      "rotatable": 17,
      "emptyCount": 4,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 8,
        "rotatableTiles": 17,
        "corners": 10,
        "tees": 1,
        "branchLengths": [
          9
        ],
        "signalPathLengths": [
          10
        ],
        "averageSignalPath": 10,
        "longestSignalPath": 10,
        "emptyCells": 4,
        "walls": 0,
        "density": 0.833,
        "estimatedDifficulty": 34,
        "interactionLoad": 18,
        "readability": 68
      }
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 1,
        "walls": 0,
        "empties": 4,
        "portals": 0,
        "cells": 24
      }
    },
    "world": 0
  },
  {
    "id": 8,
    "cols": 6,
    "rows": 4,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-8|V3|0|0|v3top|0|0",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 2,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 3,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 5,
        "y": 0,
        "t": "target",
        "endpointShape": "single",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "stub",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 5,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 0,
        "y": 2,
        "t": "tee",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 3,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 2,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 2,
        "t": "tee",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 0,
        "y": 3,
        "t": "source",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 3
      },
      "targets": [
        {
          "x": 5,
          "y": 0
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 1,
              "y": 1
            },
            {
              "x": 1,
              "y": 0
            },
            {
              "x": 0,
              "y": 0
            },
            {
              "x": 0,
              "y": 1
            },
            {
              "x": 0,
              "y": 2
            }
          ],
          "length": 4
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 2,
      "emptyCount": 4,
      "wallCount": 0,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 4,
        "actual": 4
      },
      "quality": {
        "difficulty": 37,
        "interactionLoad": 20,
        "readability": 68,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 1,
      "cycles": 0,
      "branchLengths": [
        4
      ],
      "scrambled": 9,
      "rotatable": 17,
      "emptyCount": 4,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 9,
        "rotatableTiles": 17,
        "corners": 10,
        "tees": 2,
        "branchLengths": [
          4
        ],
        "signalPathLengths": [
          12
        ],
        "averageSignalPath": 12,
        "longestSignalPath": 12,
        "emptyCells": 4,
        "walls": 0,
        "density": 0.833,
        "estimatedDifficulty": 37,
        "interactionLoad": 20,
        "readability": 68
      }
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 1,
        "walls": 0,
        "empties": 4,
        "portals": 0,
        "cells": 24
      }
    },
    "world": 0
  },
  {
    "id": 9,
    "cols": 6,
    "rows": 4,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-9|V3|0|0|v3top|0|0",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "source",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 1,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "tee",
        "rot": 1,
        "sol": 2
      },
      {
        "x": 4,
        "y": 0,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "tee",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 4,
        "y": 1,
        "t": "stub",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 5,
        "y": 1,
        "t": "target",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 0,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 3,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 0,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 3,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 0
      },
      "targets": [
        {
          "x": 5,
          "y": 1
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 4,
              "y": 1
            },
            {
              "x": 4,
              "y": 2
            },
            {
              "x": 5,
              "y": 2
            },
            {
              "x": 5,
              "y": 3
            },
            {
              "x": 4,
              "y": 3
            },
            {
              "x": 3,
              "y": 3
            },
            {
              "x": 2,
              "y": 3
            },
            {
              "x": 1,
              "y": 3
            },
            {
              "x": 1,
              "y": 2
            },
            {
              "x": 2,
              "y": 2
            },
            {
              "x": 2,
              "y": 1
            },
            {
              "x": 3,
              "y": 1
            },
            {
              "x": 3,
              "y": 0
            }
          ],
          "length": 12
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 2,
      "emptyCount": 2,
      "wallCount": 0,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 4,
        "actual": 2
      },
      "quality": {
        "difficulty": 39,
        "interactionLoad": 23,
        "readability": 65,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 1,
      "cycles": 0,
      "branchLengths": [
        12
      ],
      "scrambled": 10,
      "rotatable": 19,
      "emptyCount": 2,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 10,
        "rotatableTiles": 19,
        "corners": 11,
        "tees": 2,
        "branchLengths": [
          12
        ],
        "signalPathLengths": [
          8
        ],
        "averageSignalPath": 8,
        "longestSignalPath": 8,
        "emptyCells": 2,
        "walls": 0,
        "density": 0.917,
        "estimatedDifficulty": 39,
        "interactionLoad": 23,
        "readability": 65
      }
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 1,
        "walls": 0,
        "empties": 2,
        "portals": 0,
        "cells": 24
      }
    },
    "world": 0
  },
  {
    "id": 10,
    "cols": 6,
    "rows": 4,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-10|V3|0|0|v3top|0|0",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "source",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 1,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 0,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "tee",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 2,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 4,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 2,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 2,
        "t": "stub",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 3,
        "t": "target",
        "endpointShape": "single",
        "rot": 3,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 0
      },
      "targets": [
        {
          "x": 5,
          "y": 3
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 5,
              "y": 2
            },
            {
              "x": 4,
              "y": 2
            },
            {
              "x": 3,
              "y": 2
            },
            {
              "x": 3,
              "y": 1
            },
            {
              "x": 4,
              "y": 1
            },
            {
              "x": 5,
              "y": 1
            },
            {
              "x": 5,
              "y": 0
            },
            {
              "x": 4,
              "y": 0
            },
            {
              "x": 3,
              "y": 0
            },
            {
              "x": 2,
              "y": 0
            },
            {
              "x": 1,
              "y": 0
            },
            {
              "x": 1,
              "y": 1
            },
            {
              "x": 0,
              "y": 1
            }
          ],
          "length": 12
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 1,
      "emptyCount": 3,
      "wallCount": 0,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 4,
        "actual": 3
      },
      "quality": {
        "difficulty": 36,
        "interactionLoad": 22,
        "readability": 67,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 1,
      "cycles": 0,
      "branchLengths": [
        12
      ],
      "scrambled": 10,
      "rotatable": 18,
      "emptyCount": 3,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 10,
        "rotatableTiles": 18,
        "corners": 9,
        "tees": 1,
        "branchLengths": [
          12
        ],
        "signalPathLengths": [
          8
        ],
        "averageSignalPath": 8,
        "longestSignalPath": 8,
        "emptyCells": 3,
        "walls": 0,
        "density": 0.875,
        "estimatedDifficulty": 36,
        "interactionLoad": 22,
        "readability": 67
      }
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 1,
        "walls": 0,
        "empties": 3,
        "portals": 0,
        "cells": 24
      }
    },
    "world": 0
  },
  {
    "id": 11,
    "cols": 6,
    "rows": 4,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-11|V3|1|0|v3top|0|3",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 0,
        "decoyEnd": true
      },
      {
        "x": 3,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "source",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 1,
        "t": "tee",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 3,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 5,
        "y": 2,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 0,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 3,
        "t": "tee",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 5,
        "y": 3,
        "t": "target",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 1
      },
      "targets": [
        {
          "x": 5,
          "y": 3
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 2,
              "y": 0
            },
            {
              "x": 3,
              "y": 0
            },
            {
              "x": 4,
              "y": 0
            },
            {
              "x": 5,
              "y": 0
            },
            {
              "x": 5,
              "y": 1
            }
          ],
          "length": 4
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 2,
      "emptyCount": 4,
      "wallCount": 0,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 4,
        "actual": 4
      },
      "quality": {
        "difficulty": 37,
        "interactionLoad": 18,
        "readability": 68,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 1,
      "cycles": 0,
      "branchLengths": [
        4
      ],
      "scrambled": 8,
      "rotatable": 18,
      "emptyCount": 4,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 8,
        "rotatableTiles": 18,
        "corners": 9,
        "tees": 2,
        "branchLengths": [
          4
        ],
        "signalPathLengths": [
          15
        ],
        "averageSignalPath": 15,
        "longestSignalPath": 15,
        "emptyCells": 4,
        "walls": 0,
        "density": 0.833,
        "estimatedDifficulty": 37,
        "interactionLoad": 18,
        "readability": 68
      }
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 1,
        "walls": 0,
        "empties": 4,
        "portals": 0,
        "cells": 24
      }
    },
    "world": 0
  },
  {
    "id": 12,
    "cols": 6,
    "rows": 4,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-12|V3|2|0|v3top|0|3",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "straight",
        "rot": 3,
        "sol": 0,
        "decoyEnd": true
      },
      {
        "x": 1,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 0,
        "t": "tee",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 5,
        "y": 0,
        "t": "target",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 2,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 5,
        "y": 1,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 0,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 3,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 5,
        "y": 2,
        "t": "tee",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 0,
        "y": 3,
        "t": "source",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 3,
        "t": "obstacle"
      },
      {
        "x": 3,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 5,
        "y": 3,
        "t": "empty"
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 3
      },
      "targets": [
        {
          "x": 5,
          "y": 0
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 0,
              "y": 0
            },
            {
              "x": 1,
              "y": 0
            },
            {
              "x": 2,
              "y": 0
            }
          ],
          "length": 2
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 1,
      "emptyCount": 2,
      "wallCount": 1,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 4,
        "actual": 2
      },
      "quality": {
        "difficulty": 39,
        "interactionLoad": 21,
        "readability": 67,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 1,
      "cycles": 0,
      "branchLengths": [
        2
      ],
      "scrambled": 9,
      "rotatable": 19,
      "emptyCount": 2,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 9,
        "rotatableTiles": 19,
        "corners": 11,
        "tees": 1,
        "branchLengths": [
          2
        ],
        "signalPathLengths": [
          18
        ],
        "averageSignalPath": 18,
        "longestSignalPath": 18,
        "emptyCells": 2,
        "walls": 1,
        "density": 0.875,
        "estimatedDifficulty": 39,
        "interactionLoad": 21,
        "readability": 67
      }
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 1,
        "walls": 1,
        "empties": 2,
        "portals": 0,
        "cells": 24
      }
    },
    "world": 0
  },
  {
    "id": 13,
    "cols": 6,
    "rows": 5,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-13|V3|2|0|v3top|0|7",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 2,
        "decoyEnd": true
      },
      {
        "x": 1,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 0,
        "t": "tee",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 3,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 0,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 5,
        "y": 0,
        "t": "obstacle"
      },
      {
        "x": 0,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 2,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 5,
        "y": 1,
        "t": "target",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 3,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 3,
        "t": "tee",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 3,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 5,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 4,
        "t": "source",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 4,
        "t": "target",
        "endpointShape": "single",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 5,
        "y": 4,
        "t": "empty"
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 4
      },
      "targets": [
        {
          "x": 5,
          "y": 1
        },
        {
          "x": 4,
          "y": 4
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 0,
              "y": 0
            },
            {
              "x": 0,
              "y": 1
            },
            {
              "x": 1,
              "y": 1
            },
            {
              "x": 1,
              "y": 0
            },
            {
              "x": 2,
              "y": 0
            }
          ],
          "length": 4
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 2,
      "emptyCount": 3,
      "wallCount": 1,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 5,
        "actual": 3
      },
      "quality": {
        "difficulty": 48,
        "interactionLoad": 30,
        "readability": 67,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 2,
      "cycles": 0,
      "branchLengths": [
        4
      ],
      "scrambled": 11,
      "rotatable": 23,
      "emptyCount": 3,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 11,
        "rotatableTiles": 23,
        "corners": 15,
        "tees": 2,
        "branchLengths": [
          4
        ],
        "signalPathLengths": [
          6,
          16
        ],
        "averageSignalPath": 11,
        "longestSignalPath": 16,
        "emptyCells": 3,
        "walls": 1,
        "density": 0.867,
        "estimatedDifficulty": 48,
        "interactionLoad": 30,
        "readability": 67
      }
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 1,
        "empties": 3,
        "portals": 0,
        "cells": 30
      }
    },
    "world": 0
  },
  {
    "id": 14,
    "cols": 6,
    "rows": 5,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-14|V3|3|0|v3top|0|6",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "tee",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 4,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "stub",
        "rot": 3,
        "sol": 3,
        "decoyEnd": true
      },
      {
        "x": 0,
        "y": 1,
        "t": "source",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 1,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 1,
        "t": "obstacle"
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 2
      },
      {
        "x": 5,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 2,
        "t": "tee",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 2,
        "t": "stub",
        "rot": 0,
        "sol": 3,
        "decoyEnd": true
      },
      {
        "x": 4,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 2,
        "t": "target",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 1,
        "y": 3,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 2,
        "y": 3,
        "t": "tee",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 3,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 3
      },
      {
        "x": 5,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 0,
        "y": 4,
        "t": "obstacle"
      },
      {
        "x": 1,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 4,
        "t": "target",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 4,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 4,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 4,
        "t": "corner",
        "rot": 3,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 1
      },
      "targets": [
        {
          "x": 5,
          "y": 2
        },
        {
          "x": 2,
          "y": 4
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 5,
              "y": 0
            },
            {
              "x": 4,
              "y": 0
            },
            {
              "x": 3,
              "y": 0
            }
          ],
          "length": 2
        },
        {
          "path": [
            {
              "x": 3,
              "y": 2
            },
            {
              "x": 2,
              "y": 2
            },
            {
              "x": 2,
              "y": 3
            }
          ],
          "length": 2
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 3,
      "emptyCount": 3,
      "wallCount": 2,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 5,
        "actual": 3
      },
      "quality": {
        "difficulty": 47,
        "interactionLoad": 28,
        "readability": 68,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 2,
      "cycles": 0,
      "branchLengths": [
        2,
        2
      ],
      "scrambled": 11,
      "rotatable": 22,
      "emptyCount": 3,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 10,
        "rotatableTiles": 20,
        "corners": 10,
        "tees": 3,
        "branchLengths": [
          2,
          2
        ],
        "signalPathLengths": [
          5,
          16
        ],
        "averageSignalPath": 10.5,
        "longestSignalPath": 16,
        "emptyCells": 3,
        "walls": 2,
        "density": 0.833,
        "estimatedDifficulty": 47,
        "interactionLoad": 28,
        "readability": 68
      }
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 2,
        "empties": 3,
        "portals": 0,
        "cells": 30
      }
    },
    "world": 0
  },
  {
    "id": 15,
    "cols": 6,
    "rows": 5,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-15|V3|0|0|v3top|0|74",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "source",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 1,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "tee",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 4,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "tee",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 2,
        "y": 1,
        "t": "stub",
        "rot": 2,
        "sol": 2,
        "decoyEnd": true
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 5,
        "y": 1,
        "t": "target",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 0,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 2,
        "t": "tee",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 3,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 5,
        "y": 2,
        "t": "obstacle"
      },
      {
        "x": 0,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 2,
        "decoyEnd": true
      },
      {
        "x": 1,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 3,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 3
      },
      {
        "x": 4,
        "y": 3,
        "t": "obstacle"
      },
      {
        "x": 5,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 1,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 2,
        "y": 4,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 4,
        "t": "target",
        "endpointShape": "single",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 4,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 5,
        "y": 4,
        "t": "empty"
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 0
      },
      "targets": [
        {
          "x": 5,
          "y": 1
        },
        {
          "x": 3,
          "y": 4
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 2,
              "y": 1
            },
            {
              "x": 2,
              "y": 2
            },
            {
              "x": 1,
              "y": 2
            },
            {
              "x": 0,
              "y": 2
            },
            {
              "x": 0,
              "y": 1
            }
          ],
          "length": 4
        },
        {
          "path": [
            {
              "x": 0,
              "y": 3
            },
            {
              "x": 0,
              "y": 4
            },
            {
              "x": 1,
              "y": 4
            },
            {
              "x": 1,
              "y": 3
            },
            {
              "x": 1,
              "y": 2
            }
          ],
          "length": 4
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 3,
      "emptyCount": 3,
      "wallCount": 2,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 5,
        "actual": 3
      },
      "quality": {
        "difficulty": 52,
        "interactionLoad": 32,
        "readability": 68,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 2,
      "cycles": 0,
      "branchLengths": [
        4,
        4
      ],
      "scrambled": 12,
      "rotatable": 22,
      "emptyCount": 3,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 12,
        "rotatableTiles": 21,
        "corners": 15,
        "tees": 3,
        "branchLengths": [
          4,
          4
        ],
        "signalPathLengths": [
          8,
          13
        ],
        "averageSignalPath": 10.5,
        "longestSignalPath": 13,
        "emptyCells": 3,
        "walls": 2,
        "density": 0.833,
        "estimatedDifficulty": 52,
        "interactionLoad": 32,
        "readability": 68
      }
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 2,
        "empties": 3,
        "portals": 0,
        "cells": 30
      }
    },
    "world": 0
  },
  {
    "id": 16,
    "cols": 6,
    "rows": 4,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-16|V3|1|0|v3top|0|0",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 0,
        "t": "portal",
        "portalId": "v3-portal-1",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 4,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "portal",
        "portalId": "v3-portal-1",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 3
      },
      {
        "x": 0,
        "y": 2,
        "t": "source",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 5,
        "y": 2,
        "t": "target",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 2
      },
      "targets": [
        {
          "x": 5,
          "y": 2
        }
      ],
      "falseBranches": [],
      "portals": [
        {
          "id": "v3-portal-1",
          "a": {
            "x": 1,
            "y": 1
          },
          "b": {
            "x": 2,
            "y": 1
          },
          "ends": [
            {
              "x": 0,
              "y": 1
            },
            {
              "x": 2,
              "y": 0
            }
          ],
          "distance": 3
        }
      ],
      "portalPairCount": 1,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 0,
      "emptyCount": 4,
      "wallCount": 0,
      "geometry": "v3-independent-tree-with-virtual-portals",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 4,
        "actual": 4
      },
      "quality": {
        "difficulty": 29,
        "interactionLoad": 10,
        "readability": 68,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 1,
      "cycles": 0,
      "branchLengths": [],
      "scrambled": 4,
      "rotatable": 16,
      "emptyCount": 4,
      "portalPairs": 1,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 4,
        "rotatableTiles": 16,
        "corners": 12,
        "tees": 0,
        "branchLengths": [],
        "signalPathLengths": [
          19
        ],
        "averageSignalPath": 19,
        "longestSignalPath": 19,
        "emptyCells": 4,
        "walls": 0,
        "density": 0.833,
        "estimatedDifficulty": 29,
        "interactionLoad": 10,
        "readability": 68
      },
      "mechanicPlacements": {},
      "mechanics": [
        "portals"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 1,
        "walls": 0,
        "empties": 4,
        "portals": 2,
        "cells": 24
      }
    },
    "world": 0
  },
  {
    "id": 17,
    "cols": 7,
    "rows": 5,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-17|V3|1|0|v3top|0|26",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 2,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 4,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 6,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 3,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 4,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 6,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 0,
        "y": 2,
        "t": "source",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 3,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 4,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 6,
        "y": 2,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 0,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "portal",
        "portalId": "v3-portal-1",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 4,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 6,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 0,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 4,
        "t": "portal",
        "portalId": "v3-portal-1",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 4,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 3,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 4,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 5,
        "y": 4,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 6,
        "y": 4,
        "t": "target",
        "endpointShape": "single",
        "rot": 3,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 2
      },
      "targets": [
        {
          "x": 6,
          "y": 4
        }
      ],
      "falseBranches": [],
      "portals": [
        {
          "id": "v3-portal-1",
          "a": {
            "x": 2,
            "y": 3
          },
          "b": {
            "x": 2,
            "y": 4
          },
          "ends": [
            {
              "x": 3,
              "y": 3
            },
            {
              "x": 1,
              "y": 4
            }
          ],
          "distance": 3
        }
      ],
      "portalPairCount": 1,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 0,
      "emptyCount": 6,
      "wallCount": 0,
      "geometry": "v3-independent-tree-with-virtual-portals",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 3,
        "max": 6,
        "actual": 6
      },
      "quality": {
        "difficulty": 44,
        "interactionLoad": 23,
        "readability": 69,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 1,
      "cycles": 0,
      "branchLengths": [],
      "scrambled": 10,
      "rotatable": 25,
      "emptyCount": 6,
      "portalPairs": 1,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 10,
        "rotatableTiles": 25,
        "corners": 15,
        "tees": 0,
        "branchLengths": [],
        "signalPathLengths": [
          28
        ],
        "averageSignalPath": 28,
        "longestSignalPath": 28,
        "emptyCells": 6,
        "walls": 0,
        "density": 0.829,
        "estimatedDifficulty": 44,
        "interactionLoad": 23,
        "readability": 69
      },
      "mechanicPlacements": {},
      "mechanics": [
        "portals"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 1,
        "walls": 0,
        "empties": 6,
        "portals": 2,
        "cells": 35
      }
    },
    "world": 0
  },
  {
    "id": 18,
    "cols": 6,
    "rows": 5,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-18|V3|3|0|v3top|0|26",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "tee",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0,
        "decoyEnd": true
      },
      {
        "x": 0,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 4,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 5,
        "y": 1,
        "t": "target",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 2,
        "t": "source",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 3,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 5,
        "y": 2,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 0,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 3,
        "t": "portal",
        "portalId": "v3-portal-1",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "portal",
        "portalId": "v3-portal-1",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 5,
        "y": 3,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 0,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 4,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 4,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 4,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 2
      },
      "targets": [
        {
          "x": 5,
          "y": 1
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 5,
              "y": 0
            },
            {
              "x": 4,
              "y": 0
            },
            {
              "x": 3,
              "y": 0
            },
            {
              "x": 2,
              "y": 0
            },
            {
              "x": 1,
              "y": 0
            }
          ],
          "length": 4
        }
      ],
      "portals": [
        {
          "id": "v3-portal-1",
          "a": {
            "x": 2,
            "y": 3
          },
          "b": {
            "x": 3,
            "y": 3
          },
          "ends": [
            {
              "x": 1,
              "y": 3
            },
            {
              "x": 4,
              "y": 3
            }
          ],
          "distance": 3
        }
      ],
      "portalPairCount": 1,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 1,
      "emptyCount": 5,
      "wallCount": 0,
      "geometry": "v3-independent-tree-with-virtual-portals",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 5,
        "actual": 5
      },
      "quality": {
        "difficulty": 40,
        "interactionLoad": 23,
        "readability": 68,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 1,
      "cycles": 0,
      "branchLengths": [
        4
      ],
      "scrambled": 10,
      "rotatable": 21,
      "emptyCount": 5,
      "portalPairs": 1,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 10,
        "rotatableTiles": 21,
        "corners": 9,
        "tees": 1,
        "branchLengths": [
          4
        ],
        "signalPathLengths": [
          20
        ],
        "averageSignalPath": 20,
        "longestSignalPath": 20,
        "emptyCells": 5,
        "walls": 0,
        "density": 0.833,
        "estimatedDifficulty": 40,
        "interactionLoad": 23,
        "readability": 68
      },
      "mechanicPlacements": {},
      "mechanics": [
        "portals"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 1,
        "walls": 0,
        "empties": 5,
        "portals": 2,
        "cells": 30
      }
    },
    "world": 0
  },
  {
    "id": 19,
    "cols": 6,
    "rows": 5,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-19|V3|2|0|v3top|0|13",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 0,
        "t": "tee",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 0,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 5,
        "y": 0,
        "t": "target",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "source",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "tee",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 2,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 1,
        "t": "portal",
        "portalId": "v3-portal-1",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 5,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 3
      },
      {
        "x": 0,
        "y": 2,
        "t": "obstacle"
      },
      {
        "x": 1,
        "y": 2,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 3,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 3
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 2,
        "t": "portal",
        "portalId": "v3-portal-1",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "stub",
        "rot": 1,
        "sol": 3,
        "decoyEnd": true
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 4,
        "t": "target",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 4,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 3,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 1
      },
      "targets": [
        {
          "x": 5,
          "y": 0
        },
        {
          "x": 0,
          "y": 4
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 3,
              "y": 3
            },
            {
              "x": 2,
              "y": 3
            },
            {
              "x": 1,
              "y": 3
            },
            {
              "x": 1,
              "y": 2
            },
            {
              "x": 1,
              "y": 1
            }
          ],
          "length": 4
        }
      ],
      "portals": [
        {
          "id": "v3-portal-1",
          "a": {
            "x": 3,
            "y": 2
          },
          "b": {
            "x": 4,
            "y": 2
          },
          "ends": [
            {
              "x": 3,
              "y": 1
            },
            {
              "x": 5,
              "y": 2
            }
          ],
          "distance": 3
        }
      ],
      "portalPairCount": 1,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 2,
      "emptyCount": 2,
      "wallCount": 1,
      "geometry": "v3-independent-tree-with-virtual-portals",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 2,
        "max": 5,
        "actual": 2
      },
      "quality": {
        "difficulty": 45,
        "interactionLoad": 28,
        "readability": 66,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 2,
      "cycles": 0,
      "branchLengths": [
        4
      ],
      "scrambled": 11,
      "rotatable": 22,
      "emptyCount": 2,
      "portalPairs": 1,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 10,
        "rotatableTiles": 21,
        "corners": 11,
        "tees": 2,
        "branchLengths": [
          4
        ],
        "signalPathLengths": [
          8,
          17
        ],
        "averageSignalPath": 12.5,
        "longestSignalPath": 17,
        "emptyCells": 2,
        "walls": 1,
        "density": 0.9,
        "estimatedDifficulty": 45,
        "interactionLoad": 28,
        "readability": 66
      },
      "mechanicPlacements": {},
      "mechanics": [
        "portals"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 1,
        "empties": 2,
        "portals": 2,
        "cells": 30
      }
    },
    "world": 0
  },
  {
    "id": 20,
    "cols": 7,
    "rows": 5,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-20|V3|2|2|v3top|0|30",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "source",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "tee",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 4,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 5,
        "y": 0,
        "t": "portal",
        "portalId": "v3-portal-1",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 6,
        "y": 0,
        "t": "target",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 3
      },
      {
        "x": 2,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 3,
        "y": 1,
        "t": "portal",
        "portalId": "v3-portal-1",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 6,
        "y": 1,
        "t": "tee",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 3,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 2,
        "t": "obstacle"
      },
      {
        "x": 5,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 6,
        "y": 2,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 0,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 3,
        "t": "obstacle"
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 5,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 6,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 0,
        "y": 4,
        "t": "corner",
        "rot": 3,
        "sol": 3,
        "decoyEnd": true
      },
      {
        "x": 1,
        "y": 4,
        "t": "straight",
        "rot": 2,
        "sol": 1,
        "decoyEnd": true
      },
      {
        "x": 2,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 4,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 4,
        "y": 4,
        "t": "tee",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 5,
        "y": 4,
        "t": "target",
        "endpointShape": "single",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 6,
        "y": 4,
        "t": "empty"
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 0
      },
      "targets": [
        {
          "x": 6,
          "y": 0
        },
        {
          "x": 5,
          "y": 4
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 0,
              "y": 4
            },
            {
              "x": 0,
              "y": 3
            },
            {
              "x": 0,
              "y": 2
            },
            {
              "x": 0,
              "y": 1
            },
            {
              "x": 1,
              "y": 1
            },
            {
              "x": 1,
              "y": 0
            }
          ],
          "length": 5
        },
        {
          "path": [
            {
              "x": 1,
              "y": 4
            },
            {
              "x": 1,
              "y": 3
            },
            {
              "x": 2,
              "y": 3
            },
            {
              "x": 2,
              "y": 4
            },
            {
              "x": 3,
              "y": 4
            },
            {
              "x": 4,
              "y": 4
            }
          ],
          "length": 5
        }
      ],
      "portals": [
        {
          "id": "v3-portal-1",
          "a": {
            "x": 3,
            "y": 0
          },
          "b": {
            "x": 4,
            "y": 0
          },
          "ends": [
            {
              "x": 3,
              "y": 1
            },
            {
              "x": 5,
              "y": 0
            }
          ],
          "distance": 3
        }
      ],
      "portalPairCount": 1,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 3,
      "emptyCount": 6,
      "wallCount": 2,
      "geometry": "v3-independent-tree-with-virtual-portals",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 3,
        "max": 6,
        "actual": 6
      },
      "quality": {
        "difficulty": 52,
        "interactionLoad": 32,
        "readability": 71,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 2,
      "cycles": 0,
      "branchLengths": [
        5,
        5
      ],
      "scrambled": 12,
      "rotatable": 22,
      "emptyCount": 6,
      "portalPairs": 1,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 12,
        "rotatableTiles": 22,
        "corners": 11,
        "tees": 3,
        "branchLengths": [
          5,
          5
        ],
        "signalPathLengths": [
          10,
          15
        ],
        "averageSignalPath": 12.5,
        "longestSignalPath": 15,
        "emptyCells": 6,
        "walls": 2,
        "density": 0.771,
        "estimatedDifficulty": 52,
        "interactionLoad": 32,
        "readability": 71
      },
      "mechanicPlacements": {},
      "mechanics": [
        "portals"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 2,
        "empties": 6,
        "portals": 2,
        "cells": 35
      }
    },
    "world": 0
  },
  {
    "id": 21,
    "cols": 8,
    "rows": 5,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-21|SESSION-0MF3CFM|V3|0|17|v3top|0|7",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "source",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "tee",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2,
        "over": {
          "type": "key",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 5,
        "y": 0,
        "t": "stub",
        "rot": 1,
        "sol": 1,
        "decoyEnd": true
      },
      {
        "x": 6,
        "y": 0,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 7,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 2,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 3,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 5,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 6,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 0,
        "over": {
          "type": "hacker",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 7,
        "y": 1,
        "t": "tee",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 0,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 2,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 6,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 7,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 0,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 3,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 3
      },
      {
        "x": 5,
        "y": 3,
        "t": "obstacle"
      },
      {
        "x": 6,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 7,
        "y": 3,
        "t": "target",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 0,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 1,
        "y": 4,
        "t": "tee",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 2,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 4,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 4,
        "y": 4,
        "t": "stub",
        "rot": 3,
        "sol": 3,
        "decoyEnd": true
      },
      {
        "x": 5,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 6,
        "y": 4,
        "t": "target",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 7,
        "y": 4,
        "t": "empty"
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 0
      },
      "targets": [
        {
          "x": 7,
          "y": 3
        },
        {
          "x": 6,
          "y": 4
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 5,
              "y": 0
            },
            {
              "x": 6,
              "y": 0
            },
            {
              "x": 7,
              "y": 0
            },
            {
              "x": 7,
              "y": 1
            }
          ],
          "length": 3
        },
        {
          "path": [
            {
              "x": 4,
              "y": 4
            },
            {
              "x": 3,
              "y": 4
            },
            {
              "x": 2,
              "y": 4
            },
            {
              "x": 1,
              "y": 4
            }
          ],
          "length": 3
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 3,
      "emptyCount": 5,
      "wallCount": 1,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 3,
        "max": 6,
        "actual": 5
      },
      "quality": {
        "difficulty": 58,
        "interactionLoad": 49,
        "readability": 68,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 2,
      "cycles": 0,
      "branchLengths": [
        3,
        3
      ],
      "scrambled": 16,
      "rotatable": 31,
      "emptyCount": 5,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 16,
        "rotatableTiles": 29,
        "corners": 14,
        "tees": 3,
        "branchLengths": [
          3,
          3
        ],
        "signalPathLengths": [
          10,
          18
        ],
        "averageSignalPath": 14,
        "longestSignalPath": 18,
        "emptyCells": 5,
        "walls": 1,
        "density": 0.85,
        "estimatedDifficulty": 58,
        "interactionLoad": 49,
        "readability": 68
      },
      "mechanicPlacements": {
        "key": [
          {
            "x": 4,
            "y": 0
          }
        ],
        "hacker": [
          {
            "x": 6,
            "y": 1
          }
        ]
      },
      "mechanics": [
        "keys",
        "hackers"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 1,
        "empties": 5,
        "portals": 0,
        "cells": 40
      }
    },
    "world": 0
  },
  {
    "id": 22,
    "cols": 8,
    "rows": 5,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-22|SESSION-0MF3CFM|V3|2|3|v3top|0|2",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "tee",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 4,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 6,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 7,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 6,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 7,
        "y": 1,
        "t": "stub",
        "rot": 0,
        "sol": 0,
        "decoyEnd": true
      },
      {
        "x": 0,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 3,
        "y": 2,
        "t": "stub",
        "rot": 1,
        "sol": 1,
        "decoyEnd": true
      },
      {
        "x": 4,
        "y": 2,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 5,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 6,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 7,
        "y": 2,
        "t": "target",
        "endpointShape": "single",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 3,
        "t": "source",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 1,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 2,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 3,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0,
        "over": {
          "type": "hacker",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 5,
        "y": 3,
        "t": "tee",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 6,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 7,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 1,
        "y": 4,
        "t": "tee",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 2,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 0,
        "over": {
          "type": "key",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 3,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 4,
        "y": 4,
        "t": "target",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 4,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 6,
        "y": 4,
        "t": "obstacle"
      },
      {
        "x": 7,
        "y": 4,
        "t": "empty"
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 3
      },
      "targets": [
        {
          "x": 7,
          "y": 2
        },
        {
          "x": 4,
          "y": 4
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 7,
              "y": 1
            },
            {
              "x": 7,
              "y": 0
            },
            {
              "x": 6,
              "y": 0
            },
            {
              "x": 5,
              "y": 0
            },
            {
              "x": 4,
              "y": 0
            },
            {
              "x": 3,
              "y": 0
            }
          ],
          "length": 5
        },
        {
          "path": [
            {
              "x": 3,
              "y": 2
            },
            {
              "x": 4,
              "y": 2
            },
            {
              "x": 5,
              "y": 2
            },
            {
              "x": 5,
              "y": 3
            }
          ],
          "length": 3
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 3,
      "emptyCount": 5,
      "wallCount": 1,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 3,
        "max": 6,
        "actual": 5
      },
      "quality": {
        "difficulty": 60,
        "interactionLoad": 51,
        "readability": 68,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 2,
      "cycles": 0,
      "branchLengths": [
        5,
        3
      ],
      "scrambled": 17,
      "rotatable": 31,
      "emptyCount": 5,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 17,
        "rotatableTiles": 29,
        "corners": 14,
        "tees": 3,
        "branchLengths": [
          5,
          3
        ],
        "signalPathLengths": [
          9,
          18
        ],
        "averageSignalPath": 13.5,
        "longestSignalPath": 18,
        "emptyCells": 5,
        "walls": 1,
        "density": 0.85,
        "estimatedDifficulty": 60,
        "interactionLoad": 51,
        "readability": 68
      },
      "mechanicPlacements": {
        "key": [
          {
            "x": 2,
            "y": 4
          }
        ],
        "hacker": [
          {
            "x": 4,
            "y": 3
          }
        ]
      },
      "mechanics": [
        "keys",
        "hackers"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 1,
        "empties": 5,
        "portals": 0,
        "cells": 40
      }
    },
    "world": 0
  },
  {
    "id": 23,
    "cols": 8,
    "rows": 5,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-23|SESSION-0MF3CFM|V3|3|0|v3top|0|0",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 3,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "tee",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 6,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 7,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "source",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 1,
        "y": 1,
        "t": "obstacle"
      },
      {
        "x": 2,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 3,
        "y": 1,
        "t": "stub",
        "rot": 0,
        "sol": 2,
        "decoyEnd": true
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 1,
        "over": {
          "type": "key",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 5,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 6,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 7,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 3
      },
      {
        "x": 0,
        "y": 2,
        "t": "tee",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 3,
        "y": 2,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 4,
        "y": 2,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 5,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 6,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 7,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 2
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 3,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0,
        "over": {
          "type": "hacker",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 6,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 7,
        "y": 3,
        "t": "target",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 4,
        "t": "stub",
        "rot": 0,
        "sol": 1,
        "decoyEnd": true
      },
      {
        "x": 1,
        "y": 4,
        "t": "tee",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 4,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 3,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 5,
        "y": 4,
        "t": "target",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 6,
        "y": 4,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 7,
        "y": 4,
        "t": "corner",
        "rot": 3,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 1
      },
      "targets": [
        {
          "x": 7,
          "y": 3
        },
        {
          "x": 5,
          "y": 4
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 0,
              "y": 4
            },
            {
              "x": 1,
              "y": 4
            },
            {
              "x": 1,
              "y": 3
            },
            {
              "x": 0,
              "y": 3
            },
            {
              "x": 0,
              "y": 2
            }
          ],
          "length": 4
        },
        {
          "path": [
            {
              "x": 3,
              "y": 1
            },
            {
              "x": 3,
              "y": 2
            },
            {
              "x": 3,
              "y": 3
            },
            {
              "x": 2,
              "y": 3
            },
            {
              "x": 2,
              "y": 4
            },
            {
              "x": 1,
              "y": 4
            }
          ],
          "length": 5
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 3,
      "emptyCount": 6,
      "wallCount": 1,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 3,
        "max": 6,
        "actual": 6
      },
      "quality": {
        "difficulty": 58,
        "interactionLoad": 47,
        "readability": 69,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 2,
      "cycles": 0,
      "branchLengths": [
        4,
        5
      ],
      "scrambled": 17,
      "rotatable": 30,
      "emptyCount": 6,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 15,
        "rotatableTiles": 28,
        "corners": 16,
        "tees": 3,
        "branchLengths": [
          4,
          5
        ],
        "signalPathLengths": [
          14,
          17
        ],
        "averageSignalPath": 15.5,
        "longestSignalPath": 17,
        "emptyCells": 6,
        "walls": 1,
        "density": 0.825,
        "estimatedDifficulty": 58,
        "interactionLoad": 47,
        "readability": 69
      },
      "mechanicPlacements": {
        "key": [
          {
            "x": 4,
            "y": 1
          }
        ],
        "hacker": [
          {
            "x": 4,
            "y": 3
          }
        ]
      },
      "mechanics": [
        "keys",
        "hackers"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 1,
        "empties": 6,
        "portals": 0,
        "cells": 40
      }
    },
    "world": 0
  },
  {
    "id": 24,
    "cols": 8,
    "rows": 6,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-24|SESSION-0MF3CFM|V3|2|12|v3top|0|3",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "source",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 4,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 0,
        "t": "tee",
        "rot": 1,
        "sol": 2
      },
      {
        "x": 6,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 2
      },
      {
        "x": 7,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 1,
        "t": "obstacle"
      },
      {
        "x": 1,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 1,
        "t": "portal",
        "portalId": "v3-portal-1",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 5,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 6,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 1,
        "over": {
          "type": "key",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 7,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 2
      },
      {
        "x": 2,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 5,
        "y": 2,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 6,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 7,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 3,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 3,
        "y": 3,
        "t": "portal",
        "portalId": "v3-portal-1",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 6,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0,
        "over": {
          "type": "hacker",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 7,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 0,
        "y": 4,
        "t": "tee",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 1,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 4,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 6,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 2
      },
      {
        "x": 7,
        "y": 4,
        "t": "target",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 0,
        "y": 5,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 1,
        "y": 5,
        "t": "target",
        "endpointShape": "single",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 2,
        "y": 5,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 5,
        "t": "tee",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 5,
        "t": "stub",
        "rot": 3,
        "sol": 3,
        "decoyEnd": true
      },
      {
        "x": 5,
        "y": 5,
        "t": "stub",
        "rot": 1,
        "sol": 1,
        "decoyEnd": true
      },
      {
        "x": 6,
        "y": 5,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 7,
        "y": 5,
        "t": "empty"
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 0
      },
      "targets": [
        {
          "x": 7,
          "y": 4
        },
        {
          "x": 1,
          "y": 5
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 4,
              "y": 5
            },
            {
              "x": 3,
              "y": 5
            },
            {
              "x": 2,
              "y": 5
            },
            {
              "x": 2,
              "y": 4
            },
            {
              "x": 1,
              "y": 4
            },
            {
              "x": 0,
              "y": 4
            }
          ],
          "length": 5
        },
        {
          "path": [
            {
              "x": 5,
              "y": 5
            },
            {
              "x": 6,
              "y": 5
            },
            {
              "x": 6,
              "y": 4
            },
            {
              "x": 5,
              "y": 4
            },
            {
              "x": 4,
              "y": 4
            },
            {
              "x": 3,
              "y": 4
            },
            {
              "x": 3,
              "y": 5
            }
          ],
          "length": 6
        }
      ],
      "portals": [
        {
          "id": "v3-portal-1",
          "a": {
            "x": 2,
            "y": 2
          },
          "b": {
            "x": 3,
            "y": 2
          },
          "ends": [
            {
              "x": 2,
              "y": 1
            },
            {
              "x": 3,
              "y": 3
            }
          ],
          "distance": 3
        }
      ],
      "portalPairCount": 1,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 3,
      "emptyCount": 5,
      "wallCount": 1,
      "geometry": "v3-independent-tree-with-virtual-portals",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 4,
        "max": 8,
        "actual": 5
      },
      "quality": {
        "difficulty": 73,
        "interactionLoad": 60,
        "readability": 67,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 2,
      "cycles": 0,
      "branchLengths": [
        5,
        6
      ],
      "scrambled": 21,
      "rotatable": 37,
      "emptyCount": 5,
      "portalPairs": 1,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 21,
        "rotatableTiles": 35,
        "corners": 21,
        "tees": 3,
        "branchLengths": [
          5,
          6
        ],
        "signalPathLengths": [
          13,
          24
        ],
        "averageSignalPath": 18.5,
        "longestSignalPath": 24,
        "emptyCells": 5,
        "walls": 1,
        "density": 0.875,
        "estimatedDifficulty": 73,
        "interactionLoad": 60,
        "readability": 67
      },
      "mechanicPlacements": {
        "key": [
          {
            "x": 6,
            "y": 1
          }
        ],
        "hacker": [
          {
            "x": 6,
            "y": 3
          }
        ]
      },
      "mechanics": [
        "keys",
        "portals",
        "hackers"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 1,
        "empties": 5,
        "portals": 2,
        "cells": 48
      }
    },
    "world": 0
  },
  {
    "id": 25,
    "cols": 7,
    "rows": 6,
    "seed": "NEON-LINK-25-LONG-WINDING-KEY-PORTAL-HACKER-SPLIT",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "source",
        "rot": 2,
        "sol": 2,
        "endpointShape": "single"
      },
      {
        "x": 1,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 2
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 0,
        "t": "obstacle",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "portal",
        "rot": 1,
        "sol": 1,
        "portalId": "level25-oneway",
        "portalRole": "in"
      },
      {
        "x": 6,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 1,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 5,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 6,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 3,
        "over": {
          "type": "key",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 0,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 5,
        "y": 2,
        "t": "portal",
        "rot": 2,
        "sol": 2,
        "portalId": "level25-oneway",
        "portalRole": "out"
      },
      {
        "x": 6,
        "y": 2,
        "t": "obstacle",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 0,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 1,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 3,
        "t": "tee",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 6,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 2,
        "over": {
          "type": "hacker",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 0,
        "y": 4,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 1,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 6,
        "y": 4,
        "t": "tee",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 0,
        "y": 5,
        "t": "target",
        "rot": 0,
        "sol": 0,
        "endpointShape": "single",
        "hintInputs": [
          0
        ]
      },
      {
        "x": 1,
        "y": 5,
        "t": "straight",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 2,
        "y": 5,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 3,
        "y": 5,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 4,
        "y": 5,
        "t": "obstacle",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 5,
        "t": "obstacle",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 6,
        "y": 5,
        "t": "target",
        "rot": 0,
        "sol": 0,
        "endpointShape": "single",
        "hintInputs": [
          0
        ]
      }
    ],
    "design": {
      "source": {
        "cell": 1
      },
      "targets": [
        {
          "cell": 36
        },
        {
          "cell": 42
        }
      ],
      "key": {
        "cell": 14,
        "keyId": 1
      },
      "hacker": {
        "cell": 28,
        "keyId": 1
      },
      "portals": [
        {
          "id": "level25-oneway",
          "input": 6,
          "output": 20
        }
      ],
      "portalPairCount": 1,
      "geometry": "7x6 full board; source enters cell 8 then splits at 9. East route winds through cells 10,17,18,19,12,13 to the distant key at 14, then returns via 7 into portal 6. Portal exits at 20 and feeds tee 27 and hacker 28. South decoy route from 9 winds through 16,15,22-27 and reaches hacker without key, where it is blocked. After the hacker, cell 35 splits toward two distant routers at 36 and 42.",
      "falseBranches": [
        {
          "path": [
            9,
            16,
            15,
            22,
            23,
            24,
            25,
            26,
            27,
            28
          ],
          "blockedAt": 28,
          "reason": "long keyless winding route reaches hacker and is rejected"
        },
        {
          "path": [
            9,
            10,
            17,
            18,
            19,
            12,
            13,
            14,
            7,
            6,
            20,
            27,
            28
          ],
          "kind": "required-key-portal-route",
          "reason": "key must be collected before portal and hacker"
        }
      ],
      "mechanics": [
        "key",
        "hacker",
        "one-way-portal",
        "two-router-split"
      ],
      "emptyCount": 0,
      "obstacleCount": 7,
      "wallCount": 0,
      "quality": {
        "difficulty": 92,
        "kind": "handcrafted-winding-multi-branch"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 2,
      "portalPairs": 1,
      "emptyCount": 0,
      "metrics": {
        "estimatedDifficulty": 92
      }
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 0,
        "empties": 0,
        "portals": 2,
        "cells": 42
      }
    },
    "world": 0
  },
  {
    "id": 26,
    "cols": 8,
    "rows": 6,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-26|SESSION-0MF3CFM|V3|2|9|v3top|0|2",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "tee",
        "rot": 1,
        "sol": 2
      },
      {
        "x": 4,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 5,
        "y": 0,
        "t": "stub",
        "rot": 1,
        "sol": 1,
        "decoyEnd": true
      },
      {
        "x": 6,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 7,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "obstacle"
      },
      {
        "x": 2,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 3,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 5,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 6,
        "y": 1,
        "t": "tee",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 7,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 2
      },
      {
        "x": 2,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 3,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 5,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 6,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 7,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 3,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 5,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 6,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 7,
        "y": 3,
        "t": "target",
        "endpointShape": "single",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 4,
        "t": "source",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 1,
        "y": 4,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 2,
        "y": 4,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 3,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 4,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 5,
        "y": 4,
        "t": "stub",
        "rot": 0,
        "sol": 0,
        "decoyEnd": true
      },
      {
        "x": 6,
        "y": 4,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 7,
        "y": 4,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 5,
        "t": "corner",
        "rot": 0,
        "sol": 0,
        "locked": true
      },
      {
        "x": 1,
        "y": 5,
        "t": "tee",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 2,
        "y": 5,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 5,
        "t": "target",
        "endpointShape": "single",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 4,
        "y": 5,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 5,
        "y": 5,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 6,
        "y": 5,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 7,
        "y": 5,
        "t": "corner",
        "rot": 3,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 4
      },
      "targets": [
        {
          "x": 7,
          "y": 3
        },
        {
          "x": 3,
          "y": 5
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 5,
              "y": 0
            },
            {
              "x": 6,
              "y": 0
            },
            {
              "x": 6,
              "y": 1
            },
            {
              "x": 5,
              "y": 1
            },
            {
              "x": 4,
              "y": 1
            },
            {
              "x": 4,
              "y": 0
            },
            {
              "x": 3,
              "y": 0
            }
          ],
          "length": 6
        },
        {
          "path": [
            {
              "x": 5,
              "y": 4
            },
            {
              "x": 5,
              "y": 3
            },
            {
              "x": 5,
              "y": 2
            },
            {
              "x": 6,
              "y": 2
            },
            {
              "x": 6,
              "y": 1
            }
          ],
          "length": 4
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 3,
      "emptyCount": 8,
      "wallCount": 1,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 4,
        "max": 8,
        "actual": 8
      },
      "quality": {
        "difficulty": 73,
        "interactionLoad": 60,
        "readability": 69,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 2,
      "cycles": 0,
      "branchLengths": [
        6,
        4
      ],
      "scrambled": 21,
      "rotatable": 36,
      "emptyCount": 8,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 21,
        "rotatableTiles": 34,
        "corners": 20,
        "tees": 3,
        "branchLengths": [
          6,
          4
        ],
        "signalPathLengths": [
          4,
          26
        ],
        "averageSignalPath": 15,
        "longestSignalPath": 26,
        "emptyCells": 8,
        "walls": 1,
        "density": 0.813,
        "estimatedDifficulty": 73,
        "interactionLoad": 60,
        "readability": 69
      },
      "mechanicPlacements": {
        "locked": [
          {
            "x": 0,
            "y": 5
          }
        ]
      },
      "mechanics": [
        "locked"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 1,
        "empties": 8,
        "portals": 0,
        "cells": 48
      }
    },
    "world": 0
  },
  {
    "id": 27,
    "cols": 8,
    "rows": 6,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-27|SESSION-0MF3CFM|V3|2|7|v3top|0|4",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "source",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 1,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 0,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 4,
        "y": 0,
        "t": "tee",
        "rot": 2,
        "sol": 2,
        "over": {
          "type": "key",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 5,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 6,
        "y": 0,
        "t": "straight",
        "rot": 3,
        "sol": 0,
        "over": {
          "type": "hacker",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 7,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "tee",
        "rot": 1,
        "sol": 1,
        "locked": true
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 4,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 6,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 7,
        "y": 1,
        "t": "target",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 0,
        "y": 2,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 2,
        "y": 2,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 6,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 7,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 2,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 6,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 7,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0,
        "decoyEnd": true
      },
      {
        "x": 0,
        "y": 4,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 4,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 2,
        "y": 4,
        "t": "obstacle"
      },
      {
        "x": 3,
        "y": 4,
        "t": "obstacle"
      },
      {
        "x": 4,
        "y": 4,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 5,
        "y": 4,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 6,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 7,
        "y": 4,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 5,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 5,
        "t": "target",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 5,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 5,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 4,
        "y": 5,
        "t": "tee",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 5,
        "y": 5,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 6,
        "y": 5,
        "t": "corner",
        "rot": 2,
        "sol": 1,
        "decoyEnd": true
      },
      {
        "x": 7,
        "y": 5,
        "t": "corner",
        "rot": 0,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 0
      },
      "targets": [
        {
          "x": 7,
          "y": 1
        },
        {
          "x": 1,
          "y": 5
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 7,
              "y": 3
            },
            {
              "x": 6,
              "y": 3
            },
            {
              "x": 5,
              "y": 3
            },
            {
              "x": 5,
              "y": 2
            },
            {
              "x": 4,
              "y": 2
            },
            {
              "x": 4,
              "y": 1
            },
            {
              "x": 4,
              "y": 0
            }
          ],
          "length": 6
        },
        {
          "path": [
            {
              "x": 6,
              "y": 5
            },
            {
              "x": 7,
              "y": 5
            },
            {
              "x": 7,
              "y": 4
            },
            {
              "x": 6,
              "y": 4
            },
            {
              "x": 5,
              "y": 4
            },
            {
              "x": 5,
              "y": 5
            },
            {
              "x": 4,
              "y": 5
            }
          ],
          "length": 6
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 3,
      "emptyCount": 6,
      "wallCount": 2,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 4,
        "max": 8,
        "actual": 6
      },
      "quality": {
        "difficulty": 69,
        "interactionLoad": 62,
        "readability": 68,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 2,
      "cycles": 0,
      "branchLengths": [
        6,
        6
      ],
      "scrambled": 22,
      "rotatable": 37,
      "emptyCount": 6,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 22,
        "rotatableTiles": 37,
        "corners": 19,
        "tees": 3,
        "branchLengths": [
          6,
          6
        ],
        "signalPathLengths": [
          14,
          14
        ],
        "averageSignalPath": 14,
        "longestSignalPath": 14,
        "emptyCells": 6,
        "walls": 2,
        "density": 0.833,
        "estimatedDifficulty": 69,
        "interactionLoad": 62,
        "readability": 68
      },
      "mechanicPlacements": {
        "key": [
          {
            "x": 4,
            "y": 0
          }
        ],
        "hacker": [
          {
            "x": 6,
            "y": 0
          }
        ],
        "locked": [
          {
            "x": 0,
            "y": 1
          }
        ]
      },
      "mechanics": [
        "keys",
        "locked",
        "hackers"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 2,
        "empties": 6,
        "portals": 0,
        "cells": 48
      }
    },
    "world": 0
  },
  {
    "id": 28,
    "cols": 7,
    "rows": 6,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-28|MANUAL-28|2026-12-04",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "empty",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 0,
        "t": "target",
        "rot": 1,
        "sol": 2,
        "endpointShape": "single"
      },
      {
        "x": 2,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 3,
        "y": 0,
        "t": "empty",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 4,
        "y": 0,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 6,
        "y": 0,
        "t": "target",
        "rot": 3,
        "sol": 3,
        "endpointShape": "single"
      },
      {
        "x": 0,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 3,
        "over": {
          "type": "hacker",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 1,
        "t": "empty",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 6,
        "y": 1,
        "t": "empty",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 0,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 1,
        "y": 2,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 2,
        "t": "tee",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 2,
        "t": "tee",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 2,
        "t": "empty",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 5,
        "y": 2,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 6,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 3,
        "t": "empty",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 3,
        "t": "straight",
        "rot": 3,
        "sol": 3,
        "over": {
          "type": "key",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 3,
        "y": 3,
        "t": "tee",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 4,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 6,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 4,
        "t": "empty",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 1,
        "y": 4,
        "t": "tee",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 4,
        "t": "tee",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 4,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 4,
        "t": "empty",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 6,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 0,
        "y": 5,
        "t": "source",
        "rot": 1,
        "sol": 1,
        "endpointShape": "single"
      },
      {
        "x": 1,
        "y": 5,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 2,
        "y": 5,
        "t": "empty",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 3,
        "y": 5,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 4,
        "y": 5,
        "t": "tee",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 5,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 6,
        "y": 5,
        "t": "corner",
        "rot": 3,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "cell": 36
      },
      "targets": [
        {
          "cell": 2
        },
        {
          "cell": 7
        }
      ],
      "key": 24,
      "hacker": 11,
      "requiredConnections": [
        [
          36,
          37
        ],
        [
          37,
          30
        ],
        [
          30,
          23
        ],
        [
          30,
          31
        ],
        [
          31,
          32
        ],
        [
          32,
          25
        ],
        [
          32,
          39
        ],
        [
          9,
          2
        ],
        [
          6,
          7
        ]
      ],
      "geometry": "user-directed manual 7x6 layout; Wi-Fi branch 36-37-30 with tee branches through 23, 31-32, 25 and 39"
    },
    "report": {
      "solved": true,
      "targets": 2,
      "mechanics": [
        "key",
        "hacker",
        "branching",
        "two-router-routing"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 2,
        "empties": 7,
        "portals": 0,
        "cells": 54
      }
    },
    "world": 0
  },
  {
    "id": 29,
    "cols": 9,
    "rows": 6,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-29|SESSION-0MF3CFM|V3|0|22|v3top|0|6",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "source",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 1,
        "y": 0,
        "t": "obstacle"
      },
      {
        "x": 2,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 3,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 4,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 5,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 6,
        "y": 0,
        "t": "tee",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 7,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 8,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "tee",
        "rot": 1,
        "sol": 1,
        "locked": true
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 2
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 3
      },
      {
        "x": 6,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 7,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 8,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 0,
        "y": 2,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 3,
        "y": 2,
        "t": "stub",
        "rot": 0,
        "sol": 1,
        "decoyEnd": true
      },
      {
        "x": 4,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 6,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 7,
        "y": 2,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 8,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 1,
        "over": {
          "type": "key",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 1,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 3,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 4,
        "y": 3,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 3
      },
      {
        "x": 6,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 7,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 8,
        "y": 3,
        "t": "target",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 4,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 1,
        "y": 4,
        "t": "straight",
        "rot": 3,
        "sol": 0,
        "over": {
          "type": "hacker",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 2,
        "y": 4,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 3,
        "y": 4,
        "t": "tee",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 4,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 5,
        "y": 4,
        "t": "corner",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 6,
        "y": 4,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 7,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 8,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 0,
        "y": 5,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 5,
        "t": "obstacle"
      },
      {
        "x": 2,
        "y": 5,
        "t": "empty"
      },
      {
        "x": 3,
        "y": 5,
        "t": "target",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 5,
        "t": "corner",
        "rot": 3,
        "sol": 1,
        "decoyEnd": true
      },
      {
        "x": 5,
        "y": 5,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 6,
        "y": 5,
        "t": "empty"
      },
      {
        "x": 7,
        "y": 5,
        "t": "tee",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 8,
        "y": 5,
        "t": "corner",
        "rot": 3,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 0
      },
      "targets": [
        {
          "x": 8,
          "y": 3
        },
        {
          "x": 3,
          "y": 5
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 4,
              "y": 5
            },
            {
              "x": 5,
              "y": 5
            },
            {
              "x": 5,
              "y": 4
            },
            {
              "x": 6,
              "y": 4
            },
            {
              "x": 6,
              "y": 3
            },
            {
              "x": 6,
              "y": 2
            },
            {
              "x": 6,
              "y": 1
            },
            {
              "x": 6,
              "y": 0
            }
          ],
          "length": 7
        },
        {
          "path": [
            {
              "x": 3,
              "y": 2
            },
            {
              "x": 4,
              "y": 2
            },
            {
              "x": 5,
              "y": 2
            },
            {
              "x": 5,
              "y": 3
            },
            {
              "x": 4,
              "y": 3
            },
            {
              "x": 3,
              "y": 3
            },
            {
              "x": 3,
              "y": 4
            }
          ],
          "length": 6
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 4,
      "emptyCount": 8,
      "wallCount": 2,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 4,
        "max": 9,
        "actual": 8
      },
      "quality": {
        "difficulty": 82,
        "interactionLoad": 69,
        "readability": 69,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 2,
      "cycles": 0,
      "branchLengths": [
        7,
        6
      ],
      "scrambled": 26,
      "rotatable": 41,
      "emptyCount": 8,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 25,
        "rotatableTiles": 40,
        "corners": 22,
        "tees": 4,
        "branchLengths": [
          7,
          6
        ],
        "signalPathLengths": [
          8,
          23
        ],
        "averageSignalPath": 15.5,
        "longestSignalPath": 23,
        "emptyCells": 8,
        "walls": 2,
        "density": 0.815,
        "estimatedDifficulty": 82,
        "interactionLoad": 69,
        "readability": 69
      },
      "mechanicPlacements": {
        "key": [
          {
            "x": 0,
            "y": 3
          }
        ],
        "hacker": [
          {
            "x": 1,
            "y": 4
          }
        ],
        "locked": [
          {
            "x": 0,
            "y": 1
          }
        ]
      },
      "mechanics": [
        "keys",
        "locked",
        "hackers"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 2,
        "empties": 8,
        "portals": 0,
        "cells": 54
      }
    },
    "world": 0
  },
  {
    "id": 30,
    "cols": 9,
    "rows": 6,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-30|SESSION-0MF3CFM|V3|1|14|v3top|0|5",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "source",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 1,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 4,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 6,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 7,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 8,
        "y": 0,
        "t": "portal",
        "portalId": "v3-portal-1",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 1,
        "t": "tee",
        "rot": 1,
        "sol": 1,
        "locked": true
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 3
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 5,
        "y": 1,
        "t": "stub",
        "rot": 2,
        "sol": 3,
        "decoyEnd": true
      },
      {
        "x": 6,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 7,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 8,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 3
      },
      {
        "x": 0,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 1,
        "y": 2,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 2,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 5,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 6,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 7,
        "y": 2,
        "t": "portal",
        "portalId": "v3-portal-1",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 8,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 3,
        "t": "obstacle"
      },
      {
        "x": 1,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 3,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 5,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 6,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 7,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 8,
        "y": 3,
        "t": "target",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 0,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 4,
        "t": "obstacle"
      },
      {
        "x": 2,
        "y": 4,
        "t": "corner",
        "rot": 2,
        "sol": 1,
        "over": {
          "type": "hacker",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 3,
        "y": 4,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 4,
        "y": 4,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 5,
        "y": 4,
        "t": "tee",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 6,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 7,
        "y": 4,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 8,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 1,
        "decoyEnd": true
      },
      {
        "x": 0,
        "y": 5,
        "t": "obstacle"
      },
      {
        "x": 1,
        "y": 5,
        "t": "target",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 5,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 3,
        "y": 5,
        "t": "corner",
        "rot": 1,
        "sol": 0,
        "over": {
          "type": "key",
          "keyId": 1
        },
        "keyId": 1
      },
      {
        "x": 4,
        "y": 5,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 5,
        "t": "tee",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 6,
        "y": 5,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 7,
        "y": 5,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 8,
        "y": 5,
        "t": "corner",
        "rot": 3,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 0
      },
      "targets": [
        {
          "x": 8,
          "y": 3
        },
        {
          "x": 1,
          "y": 5
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 5,
              "y": 1
            },
            {
              "x": 4,
              "y": 1
            },
            {
              "x": 4,
              "y": 2
            },
            {
              "x": 5,
              "y": 2
            },
            {
              "x": 5,
              "y": 3
            },
            {
              "x": 5,
              "y": 4
            }
          ],
          "length": 5
        },
        {
          "path": [
            {
              "x": 8,
              "y": 4
            },
            {
              "x": 8,
              "y": 5
            },
            {
              "x": 7,
              "y": 5
            },
            {
              "x": 7,
              "y": 4
            },
            {
              "x": 6,
              "y": 4
            },
            {
              "x": 6,
              "y": 5
            },
            {
              "x": 5,
              "y": 5
            }
          ],
          "length": 6
        }
      ],
      "portals": [
        {
          "id": "v3-portal-1",
          "a": {
            "x": 8,
            "y": 1
          },
          "b": {
            "x": 8,
            "y": 2
          },
          "ends": [
            {
              "x": 8,
              "y": 0
            },
            {
              "x": 7,
              "y": 2
            }
          ],
          "distance": 3
        }
      ],
      "portalPairCount": 1,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 3,
      "emptyCount": 7,
      "wallCount": 3,
      "geometry": "v3-independent-tree-with-virtual-portals",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 4,
        "max": 9,
        "actual": 7
      },
      "quality": {
        "difficulty": 79,
        "interactionLoad": 68,
        "readability": 69,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 2,
      "cycles": 0,
      "branchLengths": [
        5,
        6
      ],
      "scrambled": 26,
      "rotatable": 39,
      "emptyCount": 7,
      "portalPairs": 1,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 25,
        "rotatableTiles": 38,
        "corners": 28,
        "tees": 3,
        "branchLengths": [
          5,
          6
        ],
        "signalPathLengths": [
          16,
          17
        ],
        "averageSignalPath": 16.5,
        "longestSignalPath": 17,
        "emptyCells": 7,
        "walls": 3,
        "density": 0.815,
        "estimatedDifficulty": 79,
        "interactionLoad": 68,
        "readability": 69
      },
      "mechanicPlacements": {
        "key": [
          {
            "x": 3,
            "y": 5
          }
        ],
        "hacker": [
          {
            "x": 2,
            "y": 4
          }
        ],
        "locked": [
          {
            "x": 0,
            "y": 1
          }
        ]
      },
      "mechanics": [
        "keys",
        "locked",
        "portals",
        "hackers"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 3,
        "empties": 7,
        "portals": 2,
        "cells": 54
      }
    },
    "world": 0
  },
  {
    "id": 31,
    "cols": 8,
    "rows": 6,
    "seed": "NEON-LINK-V3-PLAYTEST-BASE-31|SESSION-0mf3cfm|V3|0|3|v3top|0|2",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "source",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 0,
        "t": "tee",
        "rot": 1,
        "sol": 2
      },
      {
        "x": 5,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 6,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 7,
        "y": 0,
        "t": "obstacle"
      },
      {
        "x": 0,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 3,
        "y": 1,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 4,
        "y": 1,
        "t": "tee",
        "rot": 2,
        "sol": 2,
        "over": {
          "type": "virus"
        }
      },
      {
        "x": 5,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 6,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 7,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 0,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 3,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 3
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 6,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 1,
        "decoyEnd": true
      },
      {
        "x": 7,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 6,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 7,
        "y": 3,
        "t": "obstacle"
      },
      {
        "x": 0,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 4,
        "t": "corner",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 2,
        "y": 4,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 3,
        "y": 4,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 4,
        "y": 4,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 4,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 6,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 7,
        "y": 4,
        "t": "target",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 5,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 1,
        "y": 5,
        "t": "tee",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 5,
        "t": "target",
        "endpointShape": "single",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 3,
        "y": 5,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 5,
        "t": "empty"
      },
      {
        "x": 5,
        "y": 5,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 6,
        "y": 5,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 7,
        "y": 5,
        "t": "corner",
        "rot": 3,
        "sol": 3
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 0
      },
      "targets": [
        {
          "x": 7,
          "y": 4
        },
        {
          "x": 2,
          "y": 5
        }
      ],
      "falseBranches": [
        {
          "path": [
            {
              "x": 6,
              "y": 2
            },
            {
              "x": 7,
              "y": 2
            },
            {
              "x": 7,
              "y": 1
            },
            {
              "x": 6,
              "y": 1
            },
            {
              "x": 5,
              "y": 1
            },
            {
              "x": 5,
              "y": 0
            }
          ],
          "length": 5
        }
      ],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 2,
      "emptyCount": 8,
      "wallCount": 2,
      "geometry": "v3-independent-tree",
      "v3EmptyPolicy": {
        "mode": "auto",
        "min": 4,
        "max": 8,
        "actual": 8
      },
      "quality": {
        "difficulty": 72,
        "interactionLoad": 56,
        "readability": 70,
        "kind": "heuristic-not-human-judgement"
      }
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 2,
      "cycles": 0,
      "branchLengths": [
        5
      ],
      "scrambled": 19,
      "rotatable": 35,
      "emptyCount": 8,
      "portalPairs": 0,
      "emptyMode": "auto",
      "metrics": {
        "rotationsRequired": 19,
        "rotatableTiles": 35,
        "corners": 23,
        "tees": 2,
        "branchLengths": [
          5
        ],
        "signalPathLengths": [
          11,
          31
        ],
        "averageSignalPath": 21,
        "longestSignalPath": 31,
        "emptyCells": 8,
        "walls": 2,
        "density": 0.792,
        "estimatedDifficulty": 72,
        "interactionLoad": 56,
        "readability": 70
      },
      "mechanicPlacements": {
        "virus": [
          {
            "x": 4,
            "y": 1
          }
        ],
        "antivirus": []
      },
      "mechanics": [
        "virus"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 2,
        "empties": 8,
        "portals": 0,
        "cells": 48
      }
    }
  },
  {
    "id": 32,
    "cols": 8,
    "rows": 6,
    "seed": "NEON-LINK-LEVEL-32-USER-LAYOUT-2026-11-27",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 2,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 0,
        "t": "target",
        "endpointShape": "single",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 6,
        "y": 0,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 7,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 0,
        "over": {
          "type": "antivirus"
        }
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 6,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 7,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 2,
        "t": "source",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "cross",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 3,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 5,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 6,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 7,
        "y": 2,
        "t": "target",
        "endpointShape": "single",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 0,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "tee",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0,
        "over": {
          "type": "virus"
        }
      },
      {
        "x": 5,
        "y": 3,
        "t": "tee",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 6,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 7,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 0,
        "y": 4,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 1,
        "y": 4,
        "t": "empty",
        "slot": true
      },
      {
        "x": 2,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 3,
        "y": 4,
        "t": "empty",
        "slot": true
      },
      {
        "x": 4,
        "y": 4,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 5,
        "y": 4,
        "t": "empty",
        "slot": true
      },
      {
        "x": 6,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 7,
        "y": 4,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 0,
        "y": 5,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 1,
        "y": 5,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 5,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 3,
        "y": 5,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 5,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 5,
        "y": 5,
        "t": "empty"
      },
      {
        "x": 6,
        "y": 5,
        "t": "empty"
      },
      {
        "x": 7,
        "y": 5,
        "t": "empty",
        "slot": true
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 2
      },
      "targets": [
        {
          "x": 4,
          "y": 0
        },
        {
          "x": 7,
          "y": 2
        }
      ],
      "falseBranches": [],
      "portals": [],
      "portalPairCount": 0,
      "cycles": [],
      "cycleCount": 0,
      "teeCount": 2,
      "emptyCount": 13,
      "wallCount": 0,
      "geometry": "user-dictated-layout",
      "quality": {
        "difficulty": 0,
        "interactionLoad": 0,
        "readability": 0,
        "kind": "layout-awaiting-playtest"
      }
    },
    "report": {
      "solved": false,
      "startSolved": false,
      "targets": 2,
      "cycles": 0,
      "branchLengths": [],
      "scrambled": 0,
      "rotatable": 32,
      "emptyCount": 13,
      "portalPairs": 0,
      "emptyMode": "manual",
      "metrics": {
        "rotationsRequired": 0,
        "rotatableTiles": 32,
        "corners": 19,
        "tees": 2,
        "branchLengths": [],
        "signalPathLengths": [],
        "averageSignalPath": 0,
        "longestSignalPath": 0,
        "emptyCells": 13,
        "walls": 0,
        "density": 0.729,
        "estimatedDifficulty": 0,
        "interactionLoad": 0,
        "readability": 0
      },
      "mechanicPlacements": {
        "virus": [
          {
            "x": 4,
            "y": 3
          }
        ],
        "antivirus": [
          {
            "x": 3,
            "y": 1
          }
        ]
      },
      "mechanics": [
        "virus",
        "antivirus"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [
        "User-dictated tile layout; route/orientation solution requires gameplay verification."
      ],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 0,
        "empties": 13,
        "portals": 0,
        "cells": 48
      }
    }
  },
  {
    "id": 33,
    "cols": 8,
    "rows": 7,
    "seed": "NEON-LINK-LEVEL33-REFERENCE-LAYOUT-V1",
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "source",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 0,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 3,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 5,
        "y": 0,
        "t": "empty",
        "slot": true
      },
      {
        "x": 6,
        "y": 0,
        "t": "empty",
        "slot": true
      },
      {
        "x": 7,
        "y": 0,
        "t": "empty",
        "slot": true
      },
      {
        "x": 0,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 1,
        "t": "empty",
        "slot": true
      },
      {
        "x": 2,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 4,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 0,
        "over": {
          "type": "antivirus"
        }
      },
      {
        "x": 5,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 0,
        "over": {
          "type": "virus"
        }
      },
      {
        "x": 6,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 7,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 0,
        "y": 2,
        "t": "empty",
        "slot": true
      },
      {
        "x": 1,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 2,
        "t": "tee",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 4,
        "y": 2,
        "t": "empty",
        "slot": true
      },
      {
        "x": 5,
        "y": 2,
        "t": "empty",
        "slot": true
      },
      {
        "x": 6,
        "y": 2,
        "t": "corner",
        "rot": 0
      },
      {
        "x": 7,
        "y": 2,
        "t": "target",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 0,
        "y": 3,
        "t": "stub",
        "rot": 0,
        "sol": 0,
        "decoyEnd": true
      },
      {
        "x": 1,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "tee",
        "rot": 3,
        "sol": 2,
        "over": {
          "type": "key"
        }
      },
      {
        "x": 5,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 6,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 7,
        "y": 3,
        "t": "empty",
        "slot": true
      },
      {
        "x": 0,
        "y": 4,
        "t": "corner",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 1,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 0,
        "over": {
          "type": "hacker"
        }
      },
      {
        "x": 2,
        "y": 4,
        "t": "tee",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 3,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 4,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 5,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 0,
        "decoyEnd": true
      },
      {
        "x": 6,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 7,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 5,
        "t": "target",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 5,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 5,
        "t": "empty",
        "slot": true
      },
      {
        "x": 3,
        "y": 5,
        "t": "empty",
        "slot": true
      },
      {
        "x": 4,
        "y": 5,
        "t": "empty"
      },
      {
        "x": 5,
        "y": 5,
        "t": "empty"
      },
      {
        "x": 6,
        "y": 5,
        "t": "empty"
      },
      {
        "x": 7,
        "y": 5,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 6,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 6,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 6,
        "t": "empty"
      },
      {
        "x": 3,
        "y": 6,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 6,
        "t": "empty"
      },
      {
        "x": 5,
        "y": 6,
        "t": "empty"
      },
      {
        "x": 6,
        "y": 6,
        "t": "empty"
      },
      {
        "x": 7,
        "y": 6,
        "t": "empty"
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 0
      },
      "targets": [
        {
          "x": 7,
          "y": 2
        },
        {
          "x": 0,
          "y": 5
        }
      ],
      "mainPath": [
        [
          0,
          0
        ],
        [
          1,
          0
        ],
        [
          2,
          0
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          3,
          2
        ],
        [
          3,
          1
        ],
        [
          4,
          1
        ],
        [
          5,
          1
        ],
        [
          6,
          1
        ],
        [
          7,
          1
        ],
        [
          7,
          2
        ]
      ],
      "branchPaths": [
        [
          [
            3,
            2
          ],
          [
            3,
            3
          ],
          [
            4,
            3
          ],
          [
            4,
            4
          ],
          [
            3,
            4
          ],
          [
            2,
            4
          ],
          [
            1,
            4
          ],
          [
            0,
            4
          ],
          [
            0,
            5
          ]
        ]
      ],
      "falseBranches": [
        {
          "path": [
            [
              4,
              3
            ],
            [
              5,
              3
            ],
            [
              6,
              3
            ],
            [
              7,
              3
            ]
          ],
          "kind": "key-branch-decoy-toward-router1-wrong-side"
        },
        {
          "path": [
            [
              2,
              4
            ],
            [
              2,
              3
            ],
            [
              1,
              3
            ],
            [
              0,
              3
            ]
          ],
          "kind": "long-linear-dead-end"
        },
        {
          "path": [
            [
              4,
              4
            ],
            [
              5,
              4
            ]
          ],
          "kind": "short-linear-dead-end"
        }
      ],
      "mechanics": [
        "key",
        "hacker",
        "antivirus",
        "virus"
      ],
      "portalPairCount": 0,
      "cycleCount": 0,
      "teeCount": 3,
      "emptyCount": 10,
      "wallCount": 0,
      "geometry": "reference-faithful-8x7-expanded-with-empty-relief-and-linear-decoys"
    },
    "report": {
      "solved": true,
      "startSolved": false,
      "targets": 2,
      "cycles": 0,
      "branchLengths": [
        8
      ],
      "scrambled": 13,
      "rotatable": 24,
      "emptyCount": 10,
      "portalPairs": 0,
      "metrics": {
        "signalPathLengths": [
          11,
          9
        ],
        "averageSignalPath": 10,
        "longestSignalPath": 11,
        "emptyCells": 10,
        "estimatedDifficulty": 48,
        "interactionLoad": 30,
        "readability": 78
      },
      "mechanics": [
        "key",
        "hacker",
        "antivirus",
        "virus"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "sources": 1,
        "targets": 2,
        "walls": 0,
        "empties": 29,
        "cells": 56
      }
    },
    "world": 3
  },
  {
    "id": 34,
    "cols": 7,
    "rows": 6,
    "seed": "NEON-LINK-LEVEL34-7X6-USER-LAYOUT",
    "world": 3,
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "source",
        "endpointShape": "single",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 1,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 2,
        "y": 0,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 0,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 6,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 1,
        "t": "tee",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 1,
        "t": "tee",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 0,
        "over": {
          "type": "antivirus"
        }
      },
      {
        "x": 5,
        "y": 1,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 6,
        "y": 1,
        "t": "portal",
        "portalId": "level34-portal-A",
        "portalRole": "in",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 0,
        "y": 2,
        "t": "straight",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 2,
        "y": 2,
        "t": "portal",
        "portalId": "level34-portal-B",
        "portalRole": "in",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 3,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 5,
        "y": 2,
        "t": "portal",
        "portalId": "level34-portal-B",
        "portalRole": "out",
        "rot": 2,
        "sol": 3
      },
      {
        "x": 6,
        "y": 2,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 3,
        "t": "portal",
        "portalId": "level34-portal-A",
        "portalRole": "out",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 4,
        "y": 3,
        "t": "tee",
        "rot": 0,
        "sol": 0,
        "over": {
          "type": "virus"
        }
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 6,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 4,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 2,
        "y": 4,
        "t": "corner",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 3,
        "y": 4,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 4,
        "y": 4,
        "t": "tee",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 5,
        "y": 4,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 6,
        "y": 4,
        "t": "target",
        "endpointShape": "single",
        "rot": 3,
        "sol": 3,
        "hintInputs": [
          3
        ]
      },
      {
        "x": 0,
        "y": 5,
        "t": "target",
        "endpointShape": "single",
        "rot": 1,
        "sol": 1,
        "hintInputs": [
          1
        ]
      },
      {
        "x": 1,
        "y": 5,
        "t": "straight",
        "rot": 3,
        "sol": 0
      },
      {
        "x": 2,
        "y": 5,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 5,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 5,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 5,
        "t": "empty"
      },
      {
        "x": 6,
        "y": 5,
        "t": "empty"
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 0
      },
      "targets": [
        {
          "x": 6,
          "y": 4,
          "from": 3
        },
        {
          "x": 0,
          "y": 5,
          "from": 1
        }
      ],
      "portalPairs": [
        {
          "id": "level34-portal-A",
          "input": {
            "x": 6,
            "y": 1
          },
          "output": {
            "x": 0,
            "y": 3
          }
        },
        {
          "id": "level34-portal-B",
          "input": {
            "x": 2,
            "y": 2
          },
          "output": {
            "x": 5,
            "y": 2
          }
        }
      ],
      "mechanics": [
        "virus",
        "antivirus",
        "portals"
      ],
      "geometry": "7x6 user-provided layout"
    },
    "report": {
      "solved": false,
      "startSolved": false,
      "targets": 2,
      "portalPairs": 2,
      "mechanics": [
        "virus",
        "antivirus",
        "portals"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [],
      "stats": {
        "cells": 41,
        "empties": 8,
        "portals": 4
      }
    }
  },
  {
    "id": 35,
    "cols": 7,
    "rows": 6,
    "seed": "NEON-LINK-LEVEL35-USER-SCHEME-7X6-2026-11-27",
    "world": 3,
    "tiles": [
      {
        "t": "empty",
        "x": 0,
        "y": 0
      },
      {
        "x": 1,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 3,
        "y": 0,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 4,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 5,
        "y": 0,
        "t": "empty",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 6,
        "y": 0,
        "t": "target",
        "rot": 2,
        "sol": 2,
        "endpointShape": "single"
      },
      {
        "x": 0,
        "y": 1,
        "t": "source",
        "rot": 1,
        "sol": 1,
        "endpointShape": "tee"
      },
      {
        "x": 1,
        "y": 1,
        "t": "tee",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "t": "empty",
        "x": 3,
        "y": 1
      },
      {
        "x": 4,
        "y": 1,
        "t": "portal",
        "rot": 2,
        "sol": 2,
        "portalId": "level35-orange"
      },
      {
        "t": "corner",
        "x": 5,
        "y": 1,
        "sol": 0,
        "rot": 1
      },
      {
        "x": 6,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 0,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "t": "empty",
        "x": 1,
        "y": 2
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 2,
        "t": "portal",
        "rot": 3,
        "sol": 3,
        "portalId": "level35-orange"
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 0,
        "over": {
          "type": "virus"
        }
      },
      {
        "x": 5,
        "y": 2,
        "t": "tee",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 6,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 0,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "t": "empty",
        "x": 2,
        "y": 3
      },
      {
        "t": "empty",
        "x": 3,
        "y": 3
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 5,
        "y": 3,
        "t": "tee",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 6,
        "y": 3,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 0,
        "y": 4,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 1,
        "y": 4,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "t": "empty",
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 4,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 4,
        "y": 4,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "t": "empty",
        "x": 5,
        "y": 4
      },
      {
        "x": 6,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 0,
        "y": 5,
        "t": "portal",
        "rot": 0,
        "sol": 0,
        "portalId": "level35-green"
      },
      {
        "t": "empty",
        "x": 1,
        "y": 5
      },
      {
        "x": 2,
        "y": 5,
        "t": "portal",
        "rot": 1,
        "sol": 1,
        "portalId": "level35-green"
      },
      {
        "x": 3,
        "y": 5,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "t": "empty",
        "x": 4,
        "y": 5
      },
      {
        "t": "empty",
        "x": 5,
        "y": 5
      },
      {
        "x": 6,
        "y": 5,
        "t": "target",
        "rot": 0,
        "sol": 0,
        "endpointShape": "single"
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 1
      },
      "targets": [
        {
          "x": 6,
          "y": 0
        },
        {
          "x": 6,
          "y": 5
        }
      ],
      "falseBranches": [
        {
          "path": [
            2,
            3,
            4,
            5,
            6
          ],
          "kind": "orange-decoy-before-router1"
        }
      ],
      "portals": [
        {
          "id": "level35-orange",
          "a": {
            "x": 3,
            "y": 2
          },
          "b": {
            "x": 4,
            "y": 1
          }
        },
        {
          "id": "level35-green",
          "a": {
            "x": 0,
            "y": 5
          },
          "b": {
            "x": 2,
            "y": 5
          }
        }
      ],
      "portalPairCount": 2,
      "mechanics": [
        "virus",
        "portals"
      ],
      "cleanRoute": [
        8,
        15,
        22,
        23,
        30,
        29,
        36,
        38,
        39,
        32,
        33,
        26,
        27,
        20,
        21,
        14,
        7,
        28,
        35,
        42
      ],
      "infectedRoute": [
        8,
        9,
        10,
        17,
        18,
        12,
        19,
        20,
        21,
        14,
        7,
        27,
        28,
        35,
        42
      ],
      "geometry": "user-dictated-7x6-two-portal-pairs-virus-decoy-and-clean-bypass"
    },
    "report": {
      "solved": false,
      "startSolved": false,
      "targets": 2,
      "portalPairs": 2,
      "mechanics": [
        "virus",
        "portals"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [
        "User-dictated 7x6 layout; verify routing and portal flow in gameplay."
      ],
      "stats": {
        "sources": 1,
        "targets": 2,
        "portals": 4,
        "cells": 42
      }
    }
  },
  {
    "id": 36,
    "cols": 8,
    "rows": 5,
    "seed": "NEON-LINK-LEVEL36-USER-SCHEME-7X5-2026-11-28",
    "world": 3,
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 0,
        "t": "stub",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 5,
        "y": 0,
        "t": "target",
        "rot": 2,
        "sol": 2,
        "endpointShape": "single"
      },
      {
        "x": 6,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 1,
        "t": "stub",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 1,
        "t": "switch",
        "wire": "stub",
        "rot": 2,
        "sol": 2,
        "linkId": "level36-gate"
      },
      {
        "x": 3,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 1,
        "t": "gate",
        "wire": "corner",
        "rot": 3,
        "sol": 3,
        "open": false,
        "linkId": "level36-gate",
        "moveTo": {
          "x": 5,
          "y": 1
        },
        "moveWire": "corner",
        "moveRot": 0,
        "moveSol": 0,
        "homeWire": "corner",
        "homeRot": 3,
        "homeSol": 3
      },
      {
        "x": 5,
        "y": 1,
        "t": "empty"
      },
      {
        "x": 6,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 0,
        "y": 2,
        "t": "source",
        "rot": 1,
        "sol": 1,
        "endpointShape": "tee"
      },
      {
        "x": 1,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 2,
        "t": "portal",
        "rot": 3,
        "sol": 3,
        "portalId": "level36-orange"
      },
      {
        "x": 4,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 1,
        "over": {
          "type": "virus"
        }
      },
      {
        "x": 5,
        "y": 2,
        "t": "tee",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 6,
        "y": 2,
        "t": "tee",
        "rot": 0,
        "sol": 0,
        "portalId": "level36-green"
      },
      {
        "x": 0,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 7,
        "y": 2,
        "t": "portal",
        "rot": 0,
        "sol": 0,
        "portalId": "level36-green"
      },
      {
        "x": 1,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 2,
        "y": 3,
        "t": "portal",
        "rot": 0,
        "sol": 0,
        "portalId": "level36-orange"
      },
      {
        "x": 3,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 4,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 6,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 0,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 2,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 4,
        "t": "portal",
        "rot": 3,
        "sol": 3,
        "portalId": "level36-green"
      },
      {
        "x": 4,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 5,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 6,
        "y": 4,
        "t": "target",
        "rot": 0,
        "sol": 0,
        "endpointShape": "single"
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 2
      },
      "targets": [
        {
          "x": 5,
          "y": 0
        },
        {
          "x": 6,
          "y": 4
        }
      ],
      "mechanics": [
        "virus",
        "portals",
        "switch",
        "moving-gate"
      ],
      "portalPairCount": 2,
      "portals": [
        {
          "id": "level36-green",
          "a": {
            "x": 3,
            "y": 4
          },
          "b": {
            "x": 7,
            "y": 2
          }
        },
        {
          "id": "level36-orange",
          "a": {
            "x": 2,
            "y": 3
          },
          "b": {
            "x": 3,
            "y": 2
          }
        }
      ],
      "cleanRoute": [
        [
          0,
          2
        ],
        [
          0,
          3
        ],
        [
          0,
          4
        ],
        [
          1,
          4
        ],
        [
          2,
          4
        ],
        [
          3,
          4
        ],
        "portal-hop",
        {
          "x": 7,
          "y": 2
        },
        [
          6,
          1
        ],
        [
          5,
          1
        ],
        [
          5,
          0
        ]
      ],
      "secondRouterRoute": [
        {
          "x": 0,
          "y": 3
        },
        [
          6,
          3
        ],
        [
          6,
          4
        ]
      ],
      "decoyRoute": [
        [
          0,
          2
        ],
        [
          1,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        "portal-hop",
        [
          3,
          2
        ],
        [
          4,
          2
        ]
      ],
      "falseBranches": [
        {
          "path": [
            [
              0,
              2
            ],
            [
              0,
              1
            ],
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              3,
              0
            ]
          ],
          "kind": "upper-dead-end"
        },
        {
          "path": [
            [
              1,
              2
            ],
            [
              1,
              1
            ]
          ],
          "kind": "side-dead-end"
        },
        {
          "path": [
            [
              6,
              2
            ],
            [
              5,
              2
            ],
            [
              5,
              3
            ]
          ],
          "kind": "right-dead-end"
        }
      ],
      "switch": {
        "x": 2,
        "y": 1
      },
      "gateHome": {
        "x": 4,
        "y": 1
      },
      "gateOpen": {
        "x": 5,
        "y": 1
      },
      "geometry": "user-supplied-level36-preview-7x5-two-portal-pairs-two-routers-virus-bypass-switch-gate"
    },
    "report": {
      "solved": false,
      "startSolved": false,
      "targets": 2,
      "portalPairs": 2,
      "mechanics": [
        "virus",
        "portals",
        "switch",
        "moving-gate"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [
        "Updated cell layout per user's corrections; verify routing and tile orientations in gameplay."
      ],
      "stats": {
        "sources": 1,
        "targets": 2,
        "portals": 4,
        "cells": 35
      }
    }
  },
  {
    "id": 37,
    "cols": 7,
    "rows": 6,
    "seed": "NEON-LINK-LEVEL37-REFERENCE-SCHEME-7X6-2026-11-28",
    "world": 3,
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 6,
        "y": 0,
        "t": "target",
        "rot": 3,
        "sol": 3,
        "endpointShape": "single"
      },
      {
        "x": 0,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 0,
        "y": 2,
        "t": "source",
        "rot": 0,
        "sol": 0,
        "endpointShape": "tee"
      },
      {
        "x": 1,
        "y": 2,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 5,
        "t": "portal",
        "rot": 0,
        "sol": 0,
        "portalId": "level37-pair"
      },
      {
        "x": 5,
        "y": 3,
        "t": "portal",
        "rot": 3,
        "sol": 3,
        "portalId": "level37-pair"
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "stub",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 2,
        "t": "stub",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 4,
        "t": "stub",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 6,
        "y": 4,
        "t": "stub",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 4,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 5,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 4,
        "y": 5,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 5,
        "y": 5,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 6,
        "y": 5,
        "t": "corner",
        "rot": 3,
        "sol": 3
      },
      {
        "t": "corner",
        "rot": 0,
        "sol": 0,
        "x": 2,
        "y": 0
      },
      {
        "t": "corner",
        "rot": 0,
        "sol": 0,
        "x": 2,
        "y": 1
      },
      {
        "t": "corner",
        "rot": 0,
        "sol": 0,
        "x": 5,
        "y": 1
      },
      {
        "t": "switch",
        "rot": 0,
        "sol": 0,
        "linkId": "level37-gate-11",
        "x": 3,
        "y": 1
      },
      {
        "t": "tee",
        "rot": 0,
        "sol": 0,
        "x": 4,
        "y": 2
      },
      {
        "t": "switch",
        "rot": 1,
        "sol": 1,
        "linkId": "level37-gate-20",
        "x": 5,
        "y": 2
      },
      {
        "x": 2,
        "y": 2,
        "t": "gate",
        "wire": "corner",
        "rot": 2,
        "sol": 2,
        "open": false,
        "linkId": "level37-gate-11",
        "homeWire": "corner",
        "homeRot": 2,
        "homeSol": 2,
        "moveTo": {
          "x": 2,
          "y": 3
        },
        "moveWire": "corner",
        "moveRot": 2,
        "moveSol": 2
      },
      {
        "x": 5,
        "y": 0,
        "t": "gate",
        "wire": "corner",
        "rot": 1,
        "sol": 1,
        "open": false,
        "linkId": "level37-gate-20"
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 0
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 2
      },
      "targets": [
        {
          "x": 6,
          "y": 0
        }
      ],
      "mechanics": [
        "portals",
        "switch",
        "gate"
      ],
      "portalPairCount": 1,
      "portals": [
        {
          "id": "level37-pair",
          "a": {
            "x": 2,
            "y": 5
          },
          "b": {
            "x": 5,
            "y": 3
          }
        }
      ],
      "switch": {
        "x": 3,
        "y": 1
      },
      "gate": {
        "x": 5,
        "y": 0
      },
      "cleanRoute": [
        [
          0,
          2
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        "portal-hop",
        {
          "x": 5,
          "y": 3
        },
        [
          4,
          3
        ],
        [
          4,
          2
        ],
        [
          4,
          1
        ],
        [
          5,
          1
        ],
        [
          5,
          0
        ],
        [
          6,
          0
        ]
      ],
      "decoyRoute": [
        [
          0,
          2
        ],
        [
          0,
          1
        ],
        [
          0,
          0
        ],
        [
          1,
          0
        ],
        [
          2,
          0
        ],
        [
          3,
          0
        ],
        [
          4,
          0
        ],
        [
          5,
          0
        ],
        [
          6,
          0
        ]
      ],
      "falseBranches": [
        {
          "path": [
            [
              1,
              1
            ]
          ],
          "kind": "side-dead-end"
        },
        {
          "path": [
            [
              3,
              2
            ]
          ],
          "kind": "side-dead-end"
        },
        {
          "path": [
            [
              1,
              4
            ]
          ],
          "kind": "side-dead-end"
        }
      ],
      "geometry": "faithful-copy-of-user-preview-level37-7x6-one-portal-pair-one-router-switch-gate",
      "switches": [
        {
          "x": 3,
          "y": 1
        },
        {
          "x": 5,
          "y": 2
        }
      ],
      "gateHome": {
        "x": 2,
        "y": 2
      },
      "gateOpen": {
        "x": 2,
        "y": 3
      },
      "secondGate": {
        "x": 5,
        "y": 0
      }
    },
    "report": {
      "solved": false,
      "startSolved": false,
      "targets": 1,
      "portalPairs": 1,
      "mechanics": [
        "portals",
        "switch",
        "gate"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [
        "Two independent signal switches: cell 11 moves the gate from 17 to 24; cell 20 opens the fixed gate at 6. Verify signal routing in gameplay."
      ],
      "stats": {
        "sources": 1,
        "targets": 1,
        "portals": 2,
        "cells": 42
      }
    }
  },
  {
    "id": 38,
    "cols": 6,
    "rows": 7,
    "seed": "NEON-LINK-LEVEL38-USER-SCHEME-6X7-2026-11-28",
    "world": 3,
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "source",
        "rot": 2,
        "sol": 2,
        "endpointShape": "single"
      },
      {
        "x": 1,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 0,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 3,
        "y": 0,
        "t": "empty",
        "slot": true
      },
      {
        "x": 4,
        "y": 0,
        "t": "empty",
        "slot": true
      },
      {
        "x": 5,
        "y": 0,
        "t": "portal",
        "rot": 0,
        "sol": 2,
        "portalId": "level38-pair"
      },
      {
        "x": 0,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 1,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 2,
        "y": 1,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 3,
        "y": 1,
        "t": "empty",
        "slot": true
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 5,
        "y": 1,
        "t": "corner",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 0,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 2,
        "t": "tee",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 2
      },
      {
        "x": 4,
        "y": 2,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 5,
        "y": 2,
        "t": "empty",
        "slot": true
      },
      {
        "x": 0,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 1,
        "y": 3,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 2,
        "y": 3,
        "t": "empty",
        "slot": true
      },
      {
        "x": 3,
        "y": 3,
        "t": "corner",
        "rot": 1,
        "sol": 1,
        "over": {
          "type": "virus"
        }
      },
      {
        "x": 4,
        "y": 3,
        "t": "tee",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 3,
        "t": "corner",
        "slot": true,
        "rot": 0,
        "sol": 0
      },
      {
        "x": 0,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 1,
        "y": 4,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 2,
        "y": 4,
        "t": "empty",
        "slot": true
      },
      {
        "x": 3,
        "y": 4,
        "t": "straight",
        "rot": 3,
        "sol": 1
      },
      {
        "x": 4,
        "y": 4,
        "t": "empty",
        "slot": true
      },
      {
        "x": 5,
        "y": 4,
        "t": "straight",
        "slot": true,
        "rot": 1,
        "sol": 1
      },
      {
        "x": 0,
        "y": 5,
        "t": "corner",
        "rot": 2,
        "sol": 2,
        "over": {
          "type": "antivirus"
        }
      },
      {
        "x": 1,
        "y": 5,
        "t": "corner",
        "rot": 1,
        "sol": 3
      },
      {
        "x": 2,
        "y": 5,
        "t": "empty",
        "slot": true
      },
      {
        "x": 3,
        "y": 5,
        "t": "corner",
        "rot": 2,
        "sol": 0
      },
      {
        "x": 4,
        "y": 5,
        "t": "corner",
        "slot": true,
        "rot": 0,
        "sol": 0
      },
      {
        "x": 5,
        "y": 5,
        "t": "switch",
        "wire": "stub",
        "rot": 0,
        "sol": 0,
        "linkId": "level38-gate"
      },
      {
        "x": 0,
        "y": 6,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 1,
        "y": 6,
        "t": "straight",
        "rot": 0,
        "sol": 1
      },
      {
        "x": 2,
        "y": 6,
        "t": "portal",
        "rot": 1,
        "sol": 3,
        "portalId": "level38-pair"
      },
      {
        "x": 3,
        "y": 6,
        "t": "gate",
        "wire": "corner",
        "rot": 0,
        "sol": 0,
        "open": false,
        "linkId": "level38-gate",
        "moveTo": {
          "x": 4,
          "y": 6
        },
        "moveWire": "corner",
        "moveRot": 0,
        "moveSol": 0,
        "homeWire": "corner",
        "homeRot": 0,
        "homeSol": 0
      },
      {
        "x": 4,
        "y": 6,
        "t": "empty",
        "slot": true
      },
      {
        "x": 5,
        "y": 6,
        "t": "target",
        "rot": 3,
        "sol": 3,
        "endpointShape": "single"
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 0
      },
      "targets": [
        {
          "x": 5,
          "y": 6
        }
      ],
      "mechanics": [
        "switch",
        "gate",
        "portals",
        "antivirus",
        "virus"
      ],
      "portalPairCount": 1,
      "portals": [
        {
          "id": "level38-pair",
          "a": {
            "x": 2,
            "y": 6
          },
          "b": {
            "x": 5,
            "y": 0
          }
        }
      ],
      "cleanRoute": [
        [
          0,
          0
        ],
        [
          0,
          1
        ],
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          0,
          5
        ],
        [
          0,
          6
        ],
        [
          1,
          6
        ],
        [
          2,
          6
        ],
        "portal-hop",
        [
          5,
          0
        ],
        [
          5,
          1
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ],
        [
          4,
          3
        ],
        [
          3,
          3
        ],
        [
          3,
          4
        ],
        [
          3,
          5
        ],
        [
          3,
          6
        ],
        [
          4,
          6
        ],
        [
          5,
          6
        ]
      ],
      "decoyRoute": [
        [
          0,
          0
        ],
        [
          1,
          0
        ],
        [
          2,
          0
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          3,
          2
        ],
        [
          3,
          3
        ]
      ],
      "falseBranches": [],
      "geometry": "user-scheme-6x7-switch-gate-one-portal-pair-virus-antivirus",
      "switch": {
        "x": 5,
        "y": 5
      },
      "gateHome": {
        "x": 3,
        "y": 6
      },
      "gateOpen": {
        "x": 4,
        "y": 6
      }
    },
    "report": {
      "solved": false,
      "startSolved": false,
      "targets": 1,
      "portalPairs": 1,
      "mechanics": [
        "switch",
        "moving-gate",
        "portals",
        "antivirus",
        "virus"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [
        "Gate slides from cell 40 to cell 41 when the switch is activated."
      ],
      "stats": {
        "sources": 1,
        "targets": 1,
        "portals": 2,
        "cells": 42
      }
    }
  },
  {
    "id": 39,
    "cols": 7,
    "rows": 6,
    "seed": "NEON-LINK-LEVEL39-USER-ADAPTED-7X6-2026-11-28",
    "world": 3,
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "source",
        "rot": 0,
        "sol": 0,
        "endpointShape": "tee"
      },
      {
        "x": 1,
        "y": 0,
        "t": "tee",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 2,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 2
      },
      {
        "x": 3,
        "y": 0,
        "t": "empty",
        "slot": true
      },
      {
        "x": 4,
        "y": 0,
        "t": "empty",
        "slot": true
      },
      {
        "x": 5,
        "y": 0,
        "t": "portal",
        "rot": 1,
        "sol": 2,
        "portalId": "level39-pair",
        "portalRole": "out"
      },
      {
        "x": 6,
        "y": 0,
        "t": "empty",
        "slot": true
      },
      {
        "x": 0,
        "y": 1,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "straight",
        "rot": 0
      },
      {
        "x": 2,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 1
      },
      {
        "x": 3,
        "y": 1,
        "t": "empty",
        "slot": true
      },
      {
        "x": 4,
        "y": 1,
        "t": "empty",
        "slot": true
      },
      {
        "x": 5,
        "y": 1,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 6,
        "y": 1,
        "t": "empty",
        "slot": true
      },
      {
        "x": 0,
        "y": 2,
        "t": "straight",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 1,
        "y": 2,
        "t": "straight",
        "rot": 0
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 3,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 4,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 5,
        "y": 2,
        "t": "tee",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 6,
        "y": 2,
        "t": "corner",
        "rot": 0
      },
      {
        "x": 0,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "over": {
          "type": "antivirus"
        }
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 0
      },
      {
        "x": 2,
        "y": 3,
        "t": "corner",
        "rot": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "tee",
        "rot": 0,
        "sol": 0,
        "over": {
          "type": "virus"
        }
      },
      {
        "x": 4,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 5,
        "y": 3,
        "t": "switch",
        "rot": 0,
        "linkId": "level39-gate"
      },
      {
        "x": 6,
        "y": 3,
        "t": "straight",
        "rot": 0
      },
      {
        "x": 0,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 1,
        "y": 4,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 2,
        "y": 4,
        "t": "straight",
        "rot": 0
      },
      {
        "x": 3,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 4,
        "t": "gate",
        "rot": 0,
        "sol": 0,
        "linkId": "level39-gate",
        "wire": "corner",
        "moveTo": {
          "x": 5,
          "y": 5
        },
        "homeWire": "corner",
        "homeRot": 0,
        "moveWire": "corner",
        "moveRot": 0
      },
      {
        "x": 6,
        "y": 4,
        "t": "corner",
        "rot": 0
      },
      {
        "x": 0,
        "y": 5,
        "t": "empty",
        "slot": true
      },
      {
        "x": 1,
        "y": 5,
        "t": "portal",
        "rot": 3,
        "sol": 0,
        "portalId": "level39-pair",
        "portalRole": "in"
      },
      {
        "x": 2,
        "y": 5,
        "t": "corner",
        "rot": 0
      },
      {
        "x": 3,
        "y": 5,
        "t": "straight",
        "rot": 0
      },
      {
        "x": 4,
        "y": 5,
        "t": "corner",
        "rot": 0
      },
      {
        "x": 5,
        "y": 5,
        "t": "empty",
        "slot": true
      },
      {
        "x": 6,
        "y": 5,
        "t": "target",
        "rot": 3,
        "sol": 3,
        "endpointShape": "single"
      }
    ],
    "design": {
      "source": {
        "x": 0,
        "y": 0
      },
      "targets": [
        {
          "x": 6,
          "y": 5
        }
      ],
      "mechanics": [
        "antivirus",
        "virus",
        "portals",
        "switch",
        "gate"
      ],
      "portalPairCount": 1,
      "portals": [
        {
          "id": "level39-pair",
          "a": {
            "x": 1,
            "y": 5
          },
          "b": {
            "x": 5,
            "y": 0
          }
        }
      ],
      "cleanRoute": [
        [
          0,
          0
        ],
        [
          0,
          1
        ],
        [
          0,
          2
        ],
        [
          0,
          3
        ],
        [
          0,
          4
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        "portal-hop",
        [
          5,
          0
        ],
        [
          5,
          1
        ],
        [
          5,
          2
        ],
        [
          4,
          2
        ],
        [
          4,
          3
        ],
        [
          3,
          3
        ],
        [
          3,
          4
        ],
        [
          4,
          4
        ],
        [
          5,
          4
        ],
        [
          5,
          5
        ],
        [
          6,
          5
        ]
      ],
      "decoyRoute": [
        [
          0,
          0
        ],
        [
          1,
          0
        ],
        [
          2,
          0
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          3,
          2
        ],
        [
          3,
          3
        ],
        [
          3,
          4
        ],
        [
          4,
          4
        ],
        [
          5,
          4
        ],
        [
          5,
          5
        ]
      ],
      "switch": {
        "x": 5,
        "y": 4
      },
      "gate": {
        "x": 5,
        "y": 5
      },
      "geometry": "user-adapted-7x6-wifi-antivirus-portal-virus-decoy-wireless-switch-gate-router"
    },
    "report": {
      "solved": false,
      "startSolved": false,
      "targets": 1,
      "portalPairs": 1,
      "mechanics": [
        "antivirus",
        "virus",
        "portals",
        "switch",
        "gate"
      ]
    },
    "validation": {
      "valid": true,
      "errors": [],
      "warnings": [
        "Faithful first-pass adaptation from Level 39 reference; puzzle to be refined after playtesting."
      ],
      "stats": {
        "sources": 1,
        "targets": 1,
        "portals": 2,
        "cells": 42
      }
    }
  },
  {
    "id": 40,
    "cols": 7,
    "rows": 7,
    "seed": "NEON-LINK-LEVEL40-FIXED-SCRAMBLED",
    "world": 3,
    "tiles": [
      {
        "x": 0,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 1,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0,
        "over": {
          "type": "antivirus"
        }
      },
      {
        "x": 2,
        "y": 0,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 0,
        "t": "portal",
        "rot": 0,
        "sol": 3,
        "portalId": "level40-pair-1",
        "portalRole": "out"
      },
      {
        "x": 4,
        "y": 0,
        "t": "empty"
      },
      {
        "x": 5,
        "y": 0,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 6,
        "y": 0,
        "t": "target",
        "endpointShape": "single",
        "rot": 3,
        "sol": 3
      },
      {
        "x": 0,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 1,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 3,
        "y": 1,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 4,
        "y": 1,
        "t": "corner",
        "rot": 2,
        "sol": 1,
        "over": {
          "type": "key"
        }
      },
      {
        "x": 5,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 6,
        "y": 1,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 0,
        "y": 2,
        "t": "gate",
        "rot": 1,
        "sol": 1,
        "wire": "corner",
        "open": false,
        "linkId": "level40-gate"
      },
      {
        "x": 1,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 2,
        "t": "corner",
        "rot": 2,
        "sol": 1,
        "over": {
          "type": "virus"
        }
      },
      {
        "x": 3,
        "y": 2,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 2,
        "t": "tee",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 2,
        "t": "tee",
        "rot": 1,
        "sol": 0,
        "over": {
          "type": "hacker"
        }
      },
      {
        "x": 6,
        "y": 2,
        "t": "corner",
        "rot": 3,
        "sol": 2
      },
      {
        "x": 0,
        "y": 3,
        "t": "target",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 1,
        "y": 3,
        "t": "corner",
        "rot": 2,
        "sol": 1
      },
      {
        "x": 2,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 3,
        "t": "corner",
        "rot": 0,
        "sol": 3
      },
      {
        "x": 4,
        "y": 3,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 3,
        "t": "portal",
        "rot": 3,
        "sol": 2,
        "portalId": "level40-pair-2",
        "portalRole": "out"
      },
      {
        "x": 6,
        "y": 3,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 4,
        "t": "empty"
      },
      {
        "x": 1,
        "y": 4,
        "t": "portal",
        "rot": 1,
        "sol": 0,
        "portalId": "level40-pair-2",
        "portalRole": "in"
      },
      {
        "x": 2,
        "y": 4,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 4,
        "t": "tee",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 6,
        "y": 4,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 0,
        "y": 5,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 1,
        "y": 5,
        "t": "tee",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 5,
        "t": "tee",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 5,
        "t": "tee",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 4,
        "y": 5,
        "t": "tee",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 5,
        "y": 5,
        "t": "switch",
        "rot": 3,
        "sol": 0,
        "wire": "corner",
        "linkId": "level40-gate"
      },
      {
        "x": 6,
        "y": 5,
        "t": "empty"
      },
      {
        "x": 0,
        "y": 6,
        "t": "portal",
        "rot": 1,
        "sol": 0,
        "portalId": "level40-pair-1",
        "portalRole": "in"
      },
      {
        "x": 1,
        "y": 6,
        "t": "corner",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 2,
        "y": 6,
        "t": "straight",
        "rot": 1,
        "sol": 0
      },
      {
        "x": 3,
        "y": 6,
        "t": "source",
        "endpointShape": "single",
        "rot": 0,
        "sol": 0
      },
      {
        "x": 4,
        "y": 6,
        "t": "empty"
      },
      {
        "x": 5,
        "y": 6,
        "t": "empty"
      },
      {
        "x": 6,
        "y": 6,
        "t": "empty"
      }
    ],
    "design": {
      "source": {
        "cell": 46
      },
      "targets": [
        {
          "cell": 7
        },
        {
          "cell": 22
        }
      ],
      "empty": [
        5,
        28,
        29,
        42,
        47,
        48,
        49
      ],
      "portals": [
        {
          "id": "level40-pair-1",
          "input": 43,
          "output": 4
        },
        {
          "id": "level40-pair-2",
          "input": 30,
          "output": 27
        }
      ],
      "antivirus": 2,
      "key": 12,
      "virus": 17,
      "hacker": 20,
      "gate": 15,
      "switch": 41,
      "geometry": "user-dictated-cell-layout; fixed-scrambled-start; solution-rotations-stored-in-sol"
    },
    "report": {
      "solved": false,
      "targets": 2,
      "portalPairs": 2,
      "notes": [
        "All 49 cells follow the user's dictated layout. Initial rotations are fixed and intentionally scrambled; they do not change on restart."
      ]
    }
  }
];
function makeLevel(id,cols,rows,path,wrongCount){
 const tiles=[];
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)tiles.push({x,y,t:'empty'});
 function put(x,y,tile){const i=tiles.findIndex(t=>t.x===x&&t.y===y);tiles[i]=Object.assign({x,y},tile);}
 put(path[0][0],path[0][1],{t:'source'});
 put(path[path.length-1][0],path[path.length-1][1],{t:'target'});
 for(let i=1;i<path.length-1;i++){
  const p=path[i],a=path[i-1],b=path[i+1];
  const incoming=(direction(a,p)+2)%4,outgoing=direction(p,b);
  const type=incoming%2===outgoing%2?'straight':'corner';
  const base=type==='straight'?[1,3]:[0,1];
  let sol=0;
  for(let r=0;r<4;r++){const test=base.map(d=>(d+r)%4).sort().join(',');if(test===[incoming,outgoing].sort().join(',')){sol=r;break;}}
  let start=sol;
  if(i>=path.length-1-wrongCount)start=(sol+1)%4;
  else if(id===1)start=(sol+1)%4;
  put(p[0],p[1],{t:type,rot:start,sol});
 }
 return {id,cols,rows,world:Math.floor((id-1)/10),tiles};
}
function makeTeeLevel8(){
 const cols=5,rows=3,tiles=[];
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)tiles.push({x,y,t:'empty'});
 function put(x,y,tile){const i=tiles.findIndex(t=>t.x===x&&t.y===y);tiles[i]=Object.assign({x,y},tile);}
 put(0,1,{t:'source'});
 put(4,1,{t:'target'});
 put(1,1,{t:'straight',rot:0,sol:0});
 put(2,1,{t:'tee',rot:1,sol:0});
 put(3,1,{t:'straight',rot:0,sol:0});
 return {id:8,cols,rows,world:0,tiles};
}
function makeStubLevel9(){
 const cols=5,rows=3,tiles=[];
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)tiles.push({x,y,t:'empty'});
 function put(x,y,tile){const i=tiles.findIndex(t=>t.x===x&&t.y===y);tiles[i]=Object.assign({x,y},tile);}
 put(0,1,{t:'source'});
 put(4,1,{t:'target'});
 put(1,1,{t:'straight',rot:0,sol:0});
 put(2,1,{t:'tee',rot:1,sol:0});
 put(3,1,{t:'straight',rot:0,sol:0});
 put(2,2,{t:'stub',rot:0,sol:0});
 return {id:9,cols,rows,world:0,tiles};
}
function makeFinalLevel10(){
 const cols=5,rows=4,tiles=[];
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)tiles.push({x,y,t:'empty'});
 function put(x,y,tile){const i=tiles.findIndex(t=>t.x===x&&t.y===y);tiles[i]=Object.assign({x,y},tile);}
 const path=[[0,0],[1,0],[2,0],[2,1],[2,2],[3,2],[4,2],[4,1]];
 put(0,0,{t:'source'});
 put(4,1,{t:'target'});
 for(let i=1;i<path.length-1;i++){
  const p=path[i],a=path[i-1],b=path[i+1];
  const incoming=(direction(a,p)+2)%4,outgoing=direction(p,b);
  let type=incoming%2===outgoing%2?'straight':'corner';
  if(i===5)type='tee';
  const base=type==='straight'?[1,3]:(type==='corner'?[0,1]:[0,1,3]);
  let sol=0;
  for(let r=0;r<4;r++){
   const test=base.map(d=>(d+r)%4);
   if(test.includes(incoming)&&test.includes(outgoing)){sol=r;break;}
  }
  const solution=type==='tee'?0:sol;
  put(p[0],p[1],{t:type,rot:(solution+3)%4,sol:solution});
 }
 // The tee's third branch points north; the stub is a fixed terminal above it.
 put(3,1,{t:'stub',rot:2,sol:2});
 return {id:10,cols,rows,world:0,tiles};
}
function direction(a,b){const dx=b[0]-a[0],dy=b[1]-a[1];if(dx===1)return 1;if(dx===-1)return 3;if(dy===1)return 2;return 0;}
const handcraftedLevels=[
 makeLevel(1,5,1,[[0,0],[1,0],[2,0],[3,0],[4,0]],3),
 makeLevel(2,5,1,[[0,0],[1,0],[2,0],[3,0],[4,0]],2),
 makeLevel(3,5,2,[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]],3),
 makeLevel(4,4,3,[[0,0],[1,0],[2,0],[2,1],[2,2],[3,2]],3),
 makeLevel(5,4,3,[[0,0],[1,0],[1,1],[2,1],[3,1],[3,2]],3),
 makeLevel(6,5,3,[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1],[4,2]],4),
 makeLevel(7,5,3,[[0,0],[1,0],[2,0],[2,1],[3,1],[3,2],[4,2]],4),
 makeTeeLevel8(),makeStubLevel9(),makeFinalLevel10()
];
// Direction hints confirmed by the user. Cell numbers are 1-based, row-major.
const routerInputCells={1:[4],2:[4],3:[9],4:[11],5:[8],6:[10],7:[14],8:[9],9:[9],10:[15]};
for(const level of handcraftedLevels){
 const targets=level.tiles.filter(t=>t.t==='target'),wanted=routerInputCells[level.id]||[];
 targets.forEach((target,index)=>{
  const inputCell=wanted[index];if(!Number.isInteger(inputCell))return;
  const neighbor=level.tiles.find(t=>t.y*level.cols+t.x+1===inputCell);
  if(!neighbor)throw new Error('Router input cell missing: level '+level.id+' cell '+inputCell);
  const dx=neighbor.x-target.x,dy=neighbor.y-target.y;
  const side=dx===0&&dy===-1?0:dx===1&&dy===0?1:dx===0&&dy===1?2:dx===-1&&dy===0?3:-1;
  if(side<0)throw new Error('Router input cell is not adjacent: level '+level.id+' cell '+inputCell);
  target.hintInputs=[side];
 });
}
// Explicit one-way portal roles confirmed during the level-by-level review.
const portalRoles={16:{7:'in',3:'out'},17:{25:'in',30:'out'},18:{23:'in',20:'out'},19:{10:'in',18:'out'},20:{11:'in',6:'out'},24:{28:'in',11:'out'},25:{9:'in',26:'out'},30:{9:'in',26:'out'},34:{32:'in',29:'in',37:'out',52:'out'},35:{36:'in',18:'in',38:'out',12:'out'},36:{36:'in',27:'in',24:'out',20:'out'},37:{38:'in',27:'out'},38:{39:'in',6:'out'}};
for(const level of levels){
 const roles=portalRoles[level.id];if(!roles)continue;
 for(const tile of level.tiles){
  if(tile.t!=='portal')continue;
  const cell=tile.y*level.cols+tile.x+1;
  if(roles[cell])tile.portalRole=roles[cell];
 }
}
const byId=new Map(levels.map(level=>[level.id,level]));
for(const level of handcraftedLevels)byId.set(level.id,level);
const allLevels=Array.from(byId.values()).sort((a,b)=>a.id-b.id);

window.NL_LEVELS={
 get(id){const level=byId.get(id);return level?{...level,tiles:level.tiles.map(tile=>({...tile}))}:null;},
 all(){return allLevels.map(level=>({...level,tiles:level.tiles.map(tile=>({...tile}))}));}
};
})();
