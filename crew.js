// Original desk crew. Every illustration uses the same character parts.
const ink='#211e2c', line='stroke="'+ink+'" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
function picture(viewBox,body,cls=''){
  return '<svg class="'+cls+'" aria-hidden="true" viewBox="'+viewBox+'" fill="none" xmlns="http://www.w3.org/2000/svg"><g '+line+'>'+body+'</g></svg>';
}
function at(x,y,s,body,rot=0){return '<g transform="translate('+x+' '+y+') rotate('+rot+') scale('+s+')">'+body+'</g>'}
const spark=(x,y,s=1,fill='#fff475')=>at(x,y,s,'<path fill="'+fill+'" d="M0-24Q3-3 19 0Q3 4 0 24Q-3 4-19 0Q-3-3 0-24Z"/>');
function pet(type=0,face='smile',color='#ff8140',hands=true){
 const cat=type===0,rabbit=type===1,dog=type===2;
 const fur=['#ffaa48','#fffaf0','#b99afa','#9be3bf'][type];
 const ears=cat?`<path fill="${fur}" d="M-91-8L-91-84Q-92-100-77-94L-30-67Q-1-74 29-67L76-94Q92-101 91-83L91-7"/>
 <path fill="#ff8985" stroke="none" d="M-79-38V-79L-45-58M78-38V-79L46-58"/>`:rabbit?`<path fill="${fur}" d="M-62-39Q-103-169-53-163Q-17-164-18-51M11-58Q25-191 68-157Q97-133 54-36"/><path stroke="#ffc4ba" stroke-width="15" d="M-51-130l10 54M49-128L34-80"/>`:dog?'<path fill="#7956c1" d="M-34-60Q-90-110-117-27T-70 15M33-60Q92-109 119-27T70 15"/>':`<g fill="${fur}"><circle cx="-53" cy="-54" r="33"/><circle cx="53" cy="-54" r="33"/></g>`;
 const arm=(side)=>`<g transform="scale(${side} 1)"><g class="wave"><path d="M49 91Q106 85 144-38" stroke-width="46"/><path d="M49 91Q106 85 144-38" stroke="${fur}" stroke-width="38"/>
 <path fill="${fur}" d="M125-29Q111-40 114-53Q116-61 128-55Q124-79 138-73Q143-94 154-77Q168-85 168-65Q181-62 169-39L162-30"/><path d="M137-69l1 5m15-9-1 6m13 4-3 5" stroke-width="3"/>
 <g stroke="none" fill="#ff8176"><ellipse cx="146" cy="-45" rx="10" ry="8"/><circle cx="134" cy="-57" r="3"/><circle cx="146" cy="-61" r="3"/><circle cx="158" cy="-54" r="3"/></g>
 ${cat?'<path d="M112 3l18 6-24 4M104 28l15 4-23 7" fill="#e36b28" stroke="none"/>':''}
 <path d="M57 136L50 76L84 42L125 76L90 119Z" fill="${color}"/><path d="M80 51l36 32" stroke-width="3"/></g></g>`;
 const eyes=face==='happy'||face==='calm'?'<path stroke-width="6.8" d="'+(face==='happy'?'M-55-4q13-17 25 0M30-4q13-17 25 0':'M-54-4q12 12 23 0M31-4q12 12 23 0')+'"/>':[-1,1].map(i=>at(i*41,-4,1,`<ellipse fill="white" rx="${face==='oops'?21:13}" ry="${face==='oops'?23:17}"/><ellipse cx="4" cy="-2" rx="6" ry="10" fill="${ink}"/>`)).join('');
 const glasses=cat?`<g stroke-width="5.5"><circle cx="-43" cy="-3" r="33"/><circle cx="43" cy="-3" r="33"/><path d="M-10-6Q0-12 10-6M-76-10l-20-6M76-10l20-6"/></g><path d="M-66-10q4-11 13-14M20-10q4-11 13-14" stroke="#fff5dd" stroke-width="5"/>`:'';
 return `<g>${hands?arm(1)+arm(-1):''}
 <path fill="${color}" d="M-80 158L-70 84Q-63 50-29 49H30Q67 52 71 89L81 158Z"/><path fill="white" d="M-47 60l20 32L0 69l27 23L47 60"/><path fill="#ef5657" d="M-15 81L0 68l15 13-8 11 13 48-20 15-20-15 13-48Z"/><path d="M-5 93H6"/>
 <g class="head">${ears}
 <path fill="${fur}" d="M-94-20Q-74-69 0-69Q73-69 94-20Q130 65 0 65Q-128 65-94-20Z"/>
 ${cat?'<path fill="#ffaa48" stroke="none" d="M-89-9V-37L-54-61L-28-65Q0-71 28-65L54-61 89-37V-9Z"/><path stroke="#dc681f" stroke-width="11" d="M-20-59l4 12M0-61v19M20-59l-4 12M-96 0l10 5M96 0L86 5"/>':''}
 <path fill="#fff6dd" stroke="none" d="M-55 35Q-40 22-22 20Q0-1 22 20Q42 22 55 35Q48 61 0 63Q-47 62-55 35"/>
 <g fill="#ff8d80" stroke="none"><ellipse cx="-68" cy="24" rx="13" ry="7"/><ellipse cx="68" cy="24" rx="13" ry="7"/></g>
 ${eyes}${glasses}
 <path d="M-5 14h10l-5 4Z" fill="${ink}"/>
 ${face==='oops'?'<ellipse cy="36" rx="10" ry="12" fill="#663741"/>':face==='happy'?'<path fill="#642d39" d="M-19 26q19 6 38 0Q16 54 0 54T-19 26Z"/><path d="M-11 46Q0 35 11 46Q0 57-11 46" fill="#ff8b83" stroke="none"/>':'<path d="M-19 29q11 11 19-3q10 13 19 3"/>'}
 ${cat?'<path d="M-82 14l-25-2M-80 26l-25 7M82 14l25-2M80 26l25 7" stroke-width="3.5"/>':''}</g></g>`;
}
export {picture,at,pet,spark}
