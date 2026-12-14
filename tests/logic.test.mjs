
import assert from "node:assert"; import {makeTicket,ticketNumbers,checkClaims,callerDeck} from "../src/logic.js";
for(let i=0;i<300;i++){const t=makeTicket();assert.equal(t.length,3);
  t.forEach(r=>{assert.equal(r.length,9);assert.equal(r.filter(Boolean).length,5)});
  const nums=ticketNumbers(t);assert.equal(nums.length,15);assert.equal(new Set(nums).size,15);
  for(let c=0;c<9;c++){const col=t.map(r=>r[c]).filter(Boolean);assert.ok(col.length>=1&&col.length<=3);
    col.forEach(n=>assert.ok(n>=(c?c*10:1)&&n<=(c===8?90:c*10+9),`col ${c} ${n}`));
    assert.deepEqual(col,[...col].sort((a,b)=>a-b));}}
const t=makeTicket(),nums=ticketNumbers(t);
assert.equal(checkClaims(t,nums).fullHouse,true);assert.equal(checkClaims(t,nums.slice(0,4)).earlyFive,false);
assert.equal(checkClaims(t,nums.slice(0,5)).earlyFive,true);
const d=callerDeck();assert.equal(new Set(d).size,90);assert.ok(d.every(n=>n>=1&&n<=90));
console.log("housie: all tests passed (300 tickets validated)");
