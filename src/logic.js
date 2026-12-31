
// Valid Tambola ticket: 3 rows x 9 cols, 5 numbers/row, 15 total, column ranges, sorted in column.
export function shuffle(a,rng=Math.random){a=[...a];const safe=()=>{const v=Number(rng());return Number.isFinite(v)?Math.min(.999999,Math.max(0,v)):Math.random()};for(let i=a.length-1;i>0;i--){const j=Math.floor(safe()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const RANGES=[[1,9],[10,19],[20,29],[30,39],[40,49],[50,59],[60,69],[70,79],[80,90]];
export function makeTicket(rng=Math.random){
  for(let attempt=0;attempt<500;attempt++){
    // choose column counts: each col 1-3, total 15, each row exactly 5
    const counts=Array(9).fill(1); let extra=6;
    const order=shuffle([...Array(9).keys()],rng);
    for(const c of order){ if(!extra)break; const add=Math.min(2,extra, rng()<.5?1:2); counts[c]+=add; extra-=add; }
    if(extra) continue;
    // assign rows per column
    const grid=[Array(9).fill(0),Array(9).fill(0),Array(9).fill(0)];
    const rowCount=[0,0,0]; let ok=true;
    const cols=shuffle([...Array(9).keys()],rng).sort((x,y)=>counts[y]-counts[x]);
    for(const c of cols){
      const rows=shuffle([0,1,2],rng).sort((x,y)=>rowCount[x]-rowCount[y]).slice(0,counts[c]);
      for(const r of rows){ if(rowCount[r]>=5){ok=false;break} grid[r][c]=1; rowCount[r]++; }
      if(!ok)break;
    }
    if(!ok||rowCount.some(n=>n!==5)) continue;
    for(let c=0;c<9;c++){
      const [lo,hi]=RANGES[c]; const pool=shuffle(Array.from({length:hi-lo+1},(_,i)=>lo+i),rng).slice(0,counts[c]).sort((a,b)=>a-b);
      let k=0; for(let r=0;r<3;r++) if(grid[r][c]) grid[r][c]=pool[k++];
    }
    return grid;
  }
  throw new Error("ticket generation failed");
}
export function ticketNumbers(t){return t.flat().filter(Boolean)}
export function checkClaims(ticket,called){
  const s=new Set(sanitizeCalled(called));
  const safeTicket=Array.isArray(ticket)?ticket.slice(0,3).map(r=>Array.isArray(r)?r.slice(0,9).map(n=>{const v=Math.floor(clampNumber(n));return v>=1&&v<=90?v:0}):[]):[[],[],[]];
  while(safeTicket.length<3)safeTicket.push([]);
  const rows=safeTicket.map(r=>r.filter(Boolean));
  const hit=r=>r.filter(n=>s.has(n)).length;
  return {earlyFive:hit(rows.flat())>=5, topLine:hit(rows[0])===5, middleLine:hit(rows[1])===5,
    bottomLine:hit(rows[2])===5, corners:rows[0].length===5&&rows[2].length===5&&[rows[0][0],rows[0][4],rows[2][0],rows[2][4]].every(n=>s.has(n)),
    fullHouse:hit(rows.flat())===15, marked:hit(rows.flat())};
}
export function callerDeck(rng=Math.random){return shuffle(Array.from({length:90},(_,i)=>i+1),rng)}
export const CALLS={1:"Kelly's eye",7:"Lucky seven",11:"Legs eleven",22:"Two little ducks",33:"Dirty knee",55:"Snakes alive",66:"Clickety click",77:"Sunset strip",88:"Two fat ladies",90:"Top of the shop"};

export const MAX_INPUT = 1000000;
export function clampNumber(value, min = 0, max = MAX_INPUT) {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}
// Players: clamp through 0..1,000,000 first, then the game's own 1..30
// range, and explain plainly when the entered value was limited.
export function sanitizePlayers(value) {
  const raw = typeof value === 'string' ? value.trim() : value;
  if (raw === '' || raw === null || raw === undefined || !Number.isFinite(Number(raw))) {
    return { value: 6, note: 'Players was empty or not a number, so 6 tickets were made. Enter a number between 1 and 30.' };
  }
  const clamped = clampNumber(Math.floor(Number(raw)));
  if (clamped < 1) return { value: 1, note: 'Players cannot be below 1, so 1 ticket was made.' };
  if (clamped > 30) return { value: 30, note: `Players was ${clamped.toLocaleString('en-IN')}, so it was limited to 30, the most this host makes at once. Generate another set for more players.` };
  return { value: clamped, note: null };
}
export function sanitizeCalled(called) {
  if (!Array.isArray(called)) return [];
  return [...new Set(called.map((n) => Math.floor(clampNumber(n))).filter((n) => n >= 1 && n <= 90))];
}
