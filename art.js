const paths={
 triangle:'M12 3 2 21H22Z M7 12l3 2m4 0 3-2',
 parallel:'M3 10 18 3 M6 21 21 14 M8 5l4 1-2 4m1 6 4 1-2 4',
 segment:'M6 18 18 6 M3 15l6 6M15 3l6 6',
 angle:'M20 3 3 20h19M11 12q4 3 4 8',
 question:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 5 2q-2 1-2 3M12 17v.2',
 mono:'M3 8q3-4 5 3l2 5q2 5 5 1M3 18q3 1 6-5t6-6 M17 4q2-3 4-1t-4 6h5',
 equal:'M4 9H20 M4 15H20',
 pow:'M3 8q3-4 5 3l2 5q2 5 5 1M3 18q3 1 6-5t6-6 M17 4q3-4 5 0v5',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 gift:'M2 8h20v4H2zM4 12v9h16v-9M12 8v13 M12 8C1 8 6-4 12 8 18-4 23 8 12 8',
 cup:'M6 3H18V9a6 6 0 1 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v6m-5 0h10',
 sound:'M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8 M19 4q7 8 0 16',
 mute:'M3 9h4l5-5v16l-5-5H3z M16 9l6 6m0-6-6 6',
 full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 edit:'M4 15 16 3l5 5L9 20l-6 1zM13 6l5 5',
 next:'M4 12h16m-7-7 7 7-7 7',close:'M5 5l14 14m0-14L5 19',
 undo:'M3 11 9 5M3 11l6 6M3 11h11q7 0 7 8',
 reset:'M4 11a8 8 0 1 1 1 6 M4 5v6h6',
 check:'M4 12l5 5L20 6',clock:'M12 6v6l4 2 M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
 snow:'M12 1v22M2.5 6.5l19 11M2.5 17.5l19-11M9 3l3 3 3-3M9 21l3-3 3 3M3 10l4-1-1-4m12 14-1-4 4-1M6 19l1-4-4-1M21 10l-4-1 1-4',
 play:'M6 3 21 12 6 21z',pause:'M8 5v14M16 5v14'
}
function icon(k){return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
function avatar(i){
return `<svg class="animal" viewBox="0 0 90 90" aria-hidden="true">
<circle cx="45" cy="48" r="37" fill="${i?'#84507e':'#167ecc'}"/>
<path fill="${i?'#18c6b1':'#ed404d'}" d="M22 70Q47 64 68 70L69 80Q48 92 21 80Z"/>
<path fill="${i?'#048e97':'#b51c40'}" d="M27 72Q48 84 65 72L64 78Q48 87 27 78Z"/>
${i?`<path fill="#f59028" d="M14 54Q8 38 11 17Q27 19 34 31H56Q65 19 79 17Q81 38 76 54L83 62Q71 76 45 78Q19 76 7 62Z"/>
<path fill="#76322c" d="M17 25L31 35 18 44ZM73 25L59 35 72 44Z"/>
<path fill="#fff5df" d="M9 62Q27 48 45 65Q63 48 81 62Q71 76 45 78Q19 76 9 62Z"/>`:
`<circle cx="17" cy="40" r="11" fill="white"/><circle cx="73" cy="40" r="11" fill="white"/>
<circle cx="17" cy="40" r="6" fill="#ffb5ad"/><circle cx="73" cy="40" r="6" fill="#ffb5ad"/>
<path fill="#fff" d="M45 24Q14 24 12 56C7 84 82 84 78 56Q76 24 45 24Z"/>
<ellipse cx="45" cy="65" rx="15" ry="11" fill="#d9ecf9"/>`}
<g fill="#15203e"><ellipse cx="31" cy="50" rx="3" ry="4"/><ellipse cx="59" cy="50" rx="3" ry="4"/>
<path d="M38 61C38 55 52 55 52 61Q45 71 38 61"/></g>
<path d="M45 64v3m-6 1q3 3 6-1 3 4 6 1" stroke="#132544" stroke-width="2" fill="none" stroke-linecap="round"/>
<g fill="#fd918c"><ellipse cx="23" cy="57" rx="5" ry="3"/><ellipse cx="67" cy="57" rx="5" ry="3"/></g>
<g transform="rotate(${i?10:-10} 45 34)"><path fill="${i?'#fd3942':'#27adf6'}" d="M20 34Q20 9 45 9Q70 9 70 34Z"/>
<path stroke="${i?'#cc253f':'#0a77e4'}" d="M28 31Q29 19 38 13M44 31V13M61 31Q60 19 51 13" fill="none" stroke-width="3"/>
<circle cx="45" cy="9" r="8" fill="white"/>
<rect x="17" y="28" width="56" height="12" rx="6" fill="#e1f3ff"/><rect x="17" y="28" width="56" height="9" rx="5" fill="white"/></g></svg>`}
function figure(k){
if(!k)return ''
let p=(d,c='white')=>'<path stroke="'+c+'" stroke-width="2.4" fill="none" d="'+d+'"/>'
let label=(x,y,t,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="16">${t}</text>`
let g='',gold='#ffd46a'
if(['mid','line','halves'].includes(k)){
let a=k=='mid'?[25,150,275]:k=='line'?[25,137,199,275]:[25,75,125,200,275]
g=p('M25 67H275')+a.map((x,j)=>p('M'+x+' 61v12',gold)+label(x,94,(k=='mid'?'AMB':k=='line'?'ABCD':'AMCΝB')[j])).join('')
}else if(k=='tri'||k=='median'){
g=p('M45 119 150 25 255 119Z M92 65l11 13m94 0 11-13')+label(31,128,'A')+label(150,18,'B')+label(268,128,'C')
g+=k=='tri'?label(93,111,'48°',gold)+label(215,111,'?',gold):p('M150 25v94M95 114v10m5-10v10m100-10v10m5-10v10',gold)+label(150,137,'M')
}else if(k=='cross'){
g=p('M35 72H265M70 135 230 9')+p('M182 72Q182 61 175 52',gold)+label(211,60,'38°',gold)
}else if(k=='bis'){
g=p('M18 120H282M150 120 119 11')+p('M150 120 42 39',gold)+label(11,126,'A')+label(105,16,'B')+label(31,37,'C')+label(291,126,'D')+label(150,138,'O')+label(76,106,'37°',gold)
}else{
g=p('M30 34H270M30 107H270M122 138 179 2')+label(17,39,'a')+label(17,112,'b')
g+=k=='corr'?p('M190 34Q190 19 174 15M159 107Q159 92 143 88',gold)+label(207,26,'65°',gold)+label(172,96,'x',gold):p('M142 34Q142 50 157 54M111 107Q111 86 143 86',gold)+label(122,57,'68°',gold)+label(99,95,'x',gold)
}
return '<svg class="figure" viewBox="0 0 300 142">'+g+'</svg>'}
