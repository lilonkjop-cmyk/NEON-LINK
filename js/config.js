(() => {
'use strict';
window.NL_CONFIG = Object.freeze({
  MAX_LEVEL:50, DPR_MAX:2, ROTATE_MS:120, INTRO_MS:1500, FADE_MS:150, WIN_TRAVEL_SPEED:8.3, WIN_MIN_TRAVEL_MS:650, WIN_MAX_TRAVEL_MS:1600,
  CONTENT_MAX_LEVEL:40,
  generator:{seedSalt:'NEONLINK_v1',maxAttempts:50,profiles:{
    11:{minScrambled:3,minObstacles:2,minTees:0},
    12:{minScrambled:3,minObstacles:2,minTees:1},
    13:{minScrambled:4,minObstacles:3,minTees:1},
    14:{minScrambled:5,minObstacles:3,minTees:1},
    15:{minScrambled:6,minObstacles:4,minTees:2},
    16:{minScrambled:3,minObstacles:10,minTees:0,minCross:1},
    17:{minScrambled:4,minObstacles:15,minTees:1,minCross:1},
    18:{minScrambled:5,minObstacles:18,minTees:1,minCross:2},
    19:{minScrambled:6,minObstacles:18,minTees:1,minCross:2},
    20:{minScrambled:4,minObstacles:10,minTees:1,minCross:1,minHackers:1,minKeys:1},
    21:{minScrambled:3,minObstacles:10,minTees:1,minCross:1,minHackers:1,minKeys:1},
    22:{minScrambled:3,minObstacles:10,minTees:1,minCross:1,minHackers:1,minKeys:1},
    23:{minScrambled:4,minObstacles:13,minTees:1,minCross:1,minHackers:1,minKeys:1}
  }},
  STAR_GAP_MS:150, NEXT_LEVEL_MS:800, IMPULSE_SPEED:0.34,
  palette:[
    {bg:'#06130f',line:'#174b3c',accent:'#43ffc0'},
    {bg:'#06101d',line:'#173b61',accent:'#35c9ff'},
    {bg:'#10091d',line:'#44256a',accent:'#c27aff'},
    {bg:'#06191c',line:'#15545b',accent:'#42ffe0'},
    {bg:'#160d19',line:'#59304c',accent:'#ff80c8'}
  ],
  colors:{tile:'#071629',border:'#28628d',wire:'#d6ecff',glow:'#7cc4ff',active:'#19d3ff',source:'#2dff9a',target:'#ff3b5c',targetOn:'#2dff9a',text:'#b9eaff'}
});
})();