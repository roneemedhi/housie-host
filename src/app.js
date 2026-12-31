
import {makeTicket,checkClaims,callerDeck,CALLS,sanitizePlayers} from "./logic.js";
const $=id=>document.getElementById(id); let tickets=[],selected=0,deck=callerDeck(),called=[],timer=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderTickets(){$("tickets").innerHTML=tickets.map((t,i)=>`<div class="card ticket-card${i===selected?" selected":""}" data-i="${i}" role="button" tabindex="0" aria-pressed="${i===selected}" aria-label="Select ticket ${i+1}">
<strong>Ticket ${i+1}</strong><table class="ticket-table">${t.map(r=>"<tr>"+r.map(n=>`<td class="${n&&called.includes(n)?"marked":""}">${n||""}</td>`).join("")+"</tr>").join("")}</table></div>`).join("");
document.querySelectorAll("#tickets .ticket-card").forEach(el=>{const pick=()=>{selected=+el.dataset.i;renderTickets()};
el.addEventListener("click",pick);
el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pick()}});});}
$("make").onclick=()=>{const s=sanitizePlayers($("count").value);$("count").value=s.value;$("countNote").textContent=s.note||"";tickets=Array.from({length:s.value},()=>makeTicket());selected=0;renderTickets()};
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
$("copy").onclick=async()=>{try{await navigator.clipboard.writeText(invite+" "+location.href);$("copy").textContent="Copied ✓"}catch{$("copy").textContent="Copy failed, copy the page address instead"}};
$("alogin").onclick=async()=>{try{const r=await fetch("/api/admin",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({email:$("aemail").value,password:$("apass").value})});
 const d=await r.json();$("aresult").textContent=d.ok?"✅ Admin signed in — full access.":d.setupRequired?"Admin setup required on server (env vars not set yet).":"Invalid admin credentials.";}
 catch{$("aresult").textContent="Admin setup required on server (local preview has no server function)."}};
$("make").click();

import "./scene.js";

$("privacy").addEventListener("click",()=>{const open=$("privacy").getAttribute("aria-expanded")==="true";
$("privacy").setAttribute("aria-expanded",String(!open));
$("privacyNote").textContent=open?"":"Privacy: no data is collected or uploaded. Everything runs locally in your browser.";});

// Theme toggle: theme.js set data-theme before paint; keep the button in sync.
(function () {
  var btn = document.querySelector('.theme-toggle');
  if (!btn) return;
  function sync() {
    var dark = document.documentElement.dataset.theme === 'dark';
    btn.textContent = dark ? 'Light' : 'Dark';
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  btn.addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try { localStorage.setItem('housie-host:theme', next); } catch (e) {}
    sync();
  });
  sync();
})();
