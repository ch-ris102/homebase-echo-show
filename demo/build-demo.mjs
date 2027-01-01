// Vorschau mit Testwerten. Aufruf: node demo/build-demo.mjs <power-flow.js> <@mdi/js/mdi.js> <ziel.html>
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const [pf, mdiPath, out] = process.argv.slice(2);
const mdi = await import(pathToFileURL(mdiPath));
const echo = readFileSync(new URL("../dist/homebase-echo-show.js", import.meta.url), "utf8");
const icons = {};
for (const [, n] of echo.matchAll(/mdi:([a-z0-9-]+)/g)) { const k = "mdi" + n.replace(/(^|-)([a-z0-9])/g, (_, a, b) => b.toUpperCase()); if (mdi[k]) icons[n] = mdi[k]; }
const safe = (s) => s.replaceAll("</script", "<\\/script");
writeFileSync(out, `<!DOCTYPE html><html lang="de-AT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Vorschau Echo Show 15</title>
<style>body{margin:0;background:#05070a;color:#dfe5ec;font-family:system-ui,sans-serif}#f{position:relative;width:min(100vw,177.78vh);aspect-ratio:16/9;margin:auto}#f homebase-echo-show{display:block;height:100%}
.b{display:flex;flex-wrap:wrap;gap:8px;padding:12px;align-items:center}.b button{font:inherit;min-height:44px;padding:0 14px;border-radius:10px;border:1px solid #6b7683;background:none;color:inherit}</style></head><body>
<div id="f"></div><div class="b"><button id="m">Bewegung Haustür auslösen</button><span>Testwerte und gezeichnete Kamerabilder. Am Handy quer halten.</span></div>
<script type="module">
const I=${JSON.stringify(icons)};
customElements.define("ha-icon",class extends HTMLElement{connectedCallback(){const r=this.attachShadow({mode:"open"});r.innerHTML='<style>:host{display:inline-block}svg{display:block;margin:auto;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);fill:currentColor}</style><svg viewBox="0 0 24 24"><path d="'+(I[(this.getAttribute("icon")||"").slice(4)]||"")+'"/></svg>'}});
const pic=(a,b,x)=>"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="110" fill="'+a+'"/><rect y="110" width="320" height="70" fill="'+b+'"/>'+x+'</svg>');
const P=[pic("#8fa3b5","#7d7a74",'<rect x="110" y="30" width="62" height="105" fill="#5b463b"/><circle cx="162" cy="84" r="3" fill="#ddd"/><rect x="200" y="45" width="60" height="45" fill="#33424f"/>'),pic("#9fb4c6","#6f7378",'<rect x="60" y="72" width="130" height="38" rx="12" fill="#2b3d52"/><circle cx="88" cy="112" r="13" fill="#15191d"/><circle cx="162" cy="112" r="13" fill="#15191d"/>'),pic("#a9c3d6","#6f9162",'<circle cx="80" cy="76" r="36" fill="#48703f"/><rect x="75" y="100" width="10" height="32" fill="#5b463b"/><circle cx="235" cy="88" r="26" fill="#557f4a"/>')];
window.P=P;window.loadCardHelpers=async()=>({createCardElement:()=>{const d=document.createElement("div");d.innerHTML='<img src="'+P[0]+'" style="display:block;width:100%;position:static;height:auto"><div style="position:absolute;left:46%;top:38%;width:9%;height:40%;border-radius:40%;background:#22303d;animation:g 2s ease-in-out infinite alternate"></div><style>@keyframes g{to{transform:translateX(260%)}}</style>';return d}});
</script><script type="module">
${safe(readFileSync(pf, "utf8"))}
</script><script type="module">
${safe(echo)}
</script><script type="module">
const P=window.P;
const u="unit_of_measurement",S={};const add=(id,state,a={})=>S[id]={entity_id:id,state:String(state),attributes:a,last_changed:new Date(Date.now()-36e5).toISOString(),last_updated:"1"};
for(const[k,v,x]of[["d1",1210,"W"],["d2",1130,"W"],["s",690,"W"],["w",240,"W"],["b",310,"W"],["bat",-1900,"W"],["soc",64,"%"],["net",-820,"W"],["h",860,"W"],["e",7.9,"kWh"],["hv",6.2,"kWh"],["hi",1.4,"kWh"],["he",2.3,"kWh"],["pel",3450,"kg"],["sol",46.2,"°C"],["ww",54.5,"°C"]])add("sensor."+k,v,{[u]:x});
add("weather.x","partlycloudy",{temperature:3.4,humidity:71,wind_speed:9,wind_speed_unit:"km/h",supported_features:3});
P.forEach((p,i)=>add("camera.c"+i,"idle",{entity_picture:p.replace("data:","data:")}));
add("binary_sensor.m","off");add("input_boolean.r","on");{const d=(h,m)=>{const t=new Date();t.setHours(h,m,0,0);return t.toISOString()};add("sun.sun","x",{next_rising:d(7,50),next_setting:d(16,20)})}
const C=["partlycloudy","sunny","cloudy","rainy","snowy","snowy-rainy","partlycloudy","clear-night"],t=new Date();t.setMinutes(0,0,0);
const F={hourly:C.map((c,i)=>({datetime:new Date(+t+36e5*(i+1)).toISOString(),condition:c,temperature:[4,4,3,2,1,0,0,-1][i],precipitation_probability:[0,0,10,55,60,40,15,0][i]})),
daily:["partlycloudy","rainy","snowy","cloudy","sunny","partlycloudy"].map((c,i)=>({datetime:new Date(+t+864e5*i).toISOString(),condition:c,temperature:[4,3,0,1,3,5][i],templow:[-1,0,-4,-5,-6,-2][i],precipitation_probability:[20,70,65,15,0,10][i]}))};
const E=(k)=>({entity:"sensor."+k}),power={type:"custom:homebase-power-flow",roof1:E("d1"),roof2:E("d2"),south:E("s"),west:E("w"),balcony:E("b"),energy_today:E("e"),today:{home_energy:"sensor.hv",import_energy:"sensor.hi",export_energy:"sensor.he"},battery:{power:"sensor.bat",soc:"sensor.soc"},grid:{power:"sensor.net"},home:E("h")};
const el=document.createElement("homebase-echo-show");
const cam=(i,name)=>({name,snapshot:"camera.c"+i,live:"camera.c"+i});
el.setConfig({weather:"weather.x",pellets:{entity:"sensor.pel",max:6000},solar_thermal:E("sol"),hot_water:E("ww"),cam1:{...cam(0,"Haustür"),motion:"binary_sensor.m"},cam2:cam(1,"Einfahrt"),cam3:cam(2,"Garten"),hold:8,power,blinds:{entity:"input_boolean.r"}});
el._full=false;
const go=()=>el.hass={states:{...S},locale:{language:"de-AT"},themes:{},callService:async(d,s,x)=>{S[x.entity_id]={...S[x.entity_id],state:s==="turn_on"?"on":"off"};go()},callWS:async()=>[],connection:{subscribeMessage:async(cb,m)=>{cb({forecast:F[m.forecast_type]});return()=>{}}},formatEntityState:(s)=>({partlycloudy:"Teilweise bewölkt"})[s.state]??s.state};
go();document.getElementById("f").append(el);
document.getElementById("m").onclick=()=>{add("binary_sensor.m","on");S["binary_sensor.m"].last_changed=new Date().toISOString();go();setTimeout(()=>{S["binary_sensor.m"]={...S["binary_sensor.m"],state:"off"};go()},2000)};
</script></body></html>`);
