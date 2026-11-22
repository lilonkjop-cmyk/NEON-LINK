(() => {
'use strict';
window.NL_CONFIG = Object.freeze({
  MAX_LEVEL:50, DPR_MAX:2, ROTATE_MS:120, FADE_MS:150, WIN_TRAVEL_MS:850,
  CONTENT_MAX_LEVEL:15,
  generator:{seedSalt:'NEONLINK_v1',maxAttempts:50,profiles:{
    11:{cols:4,rows:3,minPath:5,maxPath:6,minScrambled:3},
    12:{cols:4,rows:3,minPath:5,maxPath:6,minScrambled:3},
    13:{cols:4,rows:3,minPath:5,maxPath:7,minScrambled:4},
    14:{cols:5,rows:3,minPath:6,maxPath:7,minScrambled:4},
    15:{cols:5,rows:3,minPath:6,maxPath:8,minScrambled:5}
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