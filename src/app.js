
import {makeTicket,checkClaims,callerDeck,CALLS} from "./logic.js";
const $=id=>document.getElementById(id); let tickets=[],selected=0,deck=callerDeck(),called=[],timer=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderTickets(){$("tickets").innerHTML=tickets.map((t,i)=>`<div class="card" data-i="${i}" style="margin:0;cursor:pointer;${i===selected?"outline:3px solid #ffd166":""}">
<strong>Ticket ${i+1}</strong><table style="width:100%;text-align:center;font-weight:700">${t.map(r=>"<tr>"+r.map(n=>`<td style="padding:8px;border:1px solid #44487a;${n&&called.includes(n)?"background:#ffd166;color:#201005":""}">${n||""}</td>`).join("")+"</tr>").join("")}</table></div>`).join("");
document.querySelectorAll("#tickets .card").forEach(el=>el.onclick=()=>{selected=+el.dataset.i;renderTickets()});}
$("make").onclick=()=>{const n=Math.min(30,Math.max(1,+$("count").value||6));tickets=Array.from({length:n},()=>makeTicket());selected=0;renderTickets()};
$("print").onclick=()=>window.print();
function speak(t){if($("voice").checked&&"speechSynthesis"in window){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(t))}}
function next(){if(called.length>=90){$("callname").textContent="All 90 called — game over!";stopAuto();return}
 const n=deck[called.length];called.push(n);$("big").textContent=n;
 $("callname").textContent=CALLS[n]?`${CALLS[n]} — ${n}`:`Number ${n}`;
 $("called").textContent=`Called (${called.length}/90): ${[...called].sort((a,b)=>a-b).join(", ")}`;
 speak(`${CALLS[n]?CALLS[n]+". ":""}${n}`);renderTickets();}
function stopAuto(){clearInterval(timer);timer=null;$("auto").textContent="▶ Auto-call"}
$("next").onclick=next;
$("auto").onclick=()=>{if(timer)return stopAuto();$("auto").textContent="⏸ Pause";timer=setInterval(next,3500);next()};
$("reset").onclick=()=>{stopAuto();deck=callerDeck();called=[];$("big").textContent="—";$("called").textContent="";$("result").textContent="";renderTickets()};
$("check").onclick=()=>{if(!tickets.length)return $("result").textContent="Generate tickets first.";
 const c=checkClaims(tickets[selected],called);
 const wins=[["Early Five",c.earlyFive],["Top Line",c.topLine],["Middle Line",c.middleLine],["Bottom Line",c.bottomLine],["Four Corners",c.corners],["FULL HOUSE",c.fullHouse]].filter(x=>x[1]).map(x=>x[0]);
 $("result").innerHTML=`Ticket ${selected+1}: <strong>${c.marked}/15 marked</strong>. ${wins.length?"✅ Valid claim: <strong>"+esc(wins.join(", "))+"</strong>":"No claim yet — keep calling!"}`;};
const invite="🎲 Housie party! I am hosting Tambola with Housie Host — free tickets, voice caller and instant claim checks. Join us!";
$("wa").href="https://wa.me/?text="+encodeURIComponent(invite+" "+location.href);
$("copy").onclick=async()=>{await navigator.clipboard.writeText(invite+" "+location.href);$("copy").textContent="Copied ✓"};
$("alogin").onclick=async()=>{try{const r=await fetch("/api/admin",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({email:$("aemail").value,password:$("apass").value})});
 const d=await r.json();$("aresult").textContent=d.ok?"✅ Admin signed in — full access.":d.setupRequired?"Admin setup required on server (env vars not set yet).":"Invalid admin credentials.";}
 catch{$("aresult").textContent="Admin setup required on server (local preview has no server function)."}};
$("make").click();

import "./scene.js";
