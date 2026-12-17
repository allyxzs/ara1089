// Página trilíngue EN/PT/ES (EN padrão, preferência em localStorage).
export const DICIONARIOS = {
 "en": {
  "name": "Public Lighting Lab",
  "tagline": "Try the future of the street before buying a single lamp.",
  "hero": "Scenario bench",
  "heroSub": "Move the sliders: consumption, cost and CO₂ react instantly. Estimates, with assumptions shown.",
  "k1": "Energy / year",
  "k2": "Cost / year",
  "k3": "CO₂ / year",
  "k4": "Saving vs sodium",
  "a": "Poles",
  "b": "Dimming (%)",
  "c": "Hours per night",
  "d": "Tariff (per kWh)",
  "e": "Technology",
  "f": "Effective watts / pole",
  "led": "LED 60 W",
  "sodium": "Sodium 150 W",
  "halogen": "Halogen 250 W",
  "detail": "Three technologies, same street",
  "note": "Demo scenario is fictional and fixed. Estimates assume flat wattage per technology, linear dimming savings and 0.10 kg CO₂ per kWh — real projects need photometric design and the utility's tariff table.",
  "local": "Local & private · 127.0.0.1 only · no telemetry",
  "demoData": "Deterministic offline demo"
 },
 "pt": {
  "name": "Laboratório de Iluminação Pública",
  "tagline": "Teste o futuro da rua antes de comprar uma lâmpada.",
  "hero": "Bancada de cenários",
  "heroSub": "Mexa nos controles: consumo, custo e CO₂ reagem na hora. Estimativas, com premissas à mostra.",
  "k1": "Energia / ano",
  "k2": "Custo / ano",
  "k3": "CO₂ / ano",
  "k4": "Economia vs sódio",
  "a": "Postes",
  "b": "Dimerização (%)",
  "c": "Horas por noite",
  "d": "Tarifa (por kWh)",
  "e": "Tecnologia",
  "f": "Watts efetivos / poste",
  "led": "LED 60 W",
  "sodium": "Sódio 150 W",
  "halogen": "Halógena 250 W",
  "detail": "Três tecnologias, a mesma rua",
  "note": "Cenário da demo é fictício e fixo. As estimativas supõem potência fixa por tecnologia, economia linear da dimerização e 0,10 kg de CO₂ por kWh — projeto real exige estudo luminotécnico e a tabela tarifária da concessionária.",
  "local": "Local e privado · só 127.0.0.1 · sem telemetria",
  "demoData": "Demo offline determinística"
 },
 "es": {
  "name": "Laboratorio de Alumbrado Público",
  "tagline": "Prueba el futuro de la calle antes de comprar una lámpara.",
  "hero": "Banco de escenarios",
  "heroSub": "Mueve los controles: consumo, costo y CO₂ reaccionan al instante. Estimaciones, con supuestos a la vista.",
  "k1": "Energía / año",
  "k2": "Costo / año",
  "k3": "CO₂ / año",
  "k4": "Ahorro vs sodio",
  "a": "Postes",
  "b": "Atenuación (%)",
  "c": "Horas por noche",
  "d": "Tarifa (por kWh)",
  "e": "Tecnología",
  "f": "Vatios efectivos / poste",
  "led": "LED 60 W",
  "sodium": "Sodio 150 W",
  "halogen": "Halógena 250 W",
  "detail": "Tres tecnologías, la misma calle",
  "note": "El escenario de la demo es ficticio y fijo. Las estimaciones suponen potencia fija por tecnología, ahorro lineal de la atenuación y 0,10 kg de CO₂ por kWh — un proyecto real exige estudio luminotécnico y la tabla tarifaria de la concesionaria.",
  "local": "Local y privado · solo 127.0.0.1 · sin telemetría",
  "demoData": "Demo sin conexión determinista"
 }
};

const PAGINA = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1089 · Public Lighting Lab</title>
<style>
:root{--acc:#b18cff;--acc2:#38e1ff;--bg:#070b16;--txt:#eef2ff;--mut:#9aa7c7;--line:rgba(255,255,255,.12)}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:radial-gradient(900px 500px at 85% -10%,color-mix(in srgb,var(--acc) 22%,transparent),transparent),radial-gradient(700px 420px at -10% 110%,color-mix(in srgb,var(--acc2) 16%,transparent),transparent),var(--bg);color:var(--txt);min-height:100vh}
.wrap{max-width:1120px;margin:0 auto;padding:28px 20px 48px}
header.top{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between}
.brand{display:flex;gap:16px;align-items:center;flex-wrap:wrap}
.mark{width:58px;height:58px;border-radius:18px;background:linear-gradient(140deg,var(--acc),var(--acc2));display:grid;place-items:center;font-weight:900;color:#0a0f1e;font-size:19px;box-shadow:0 10px 30px -10px var(--acc)}
h1{margin:0;font-size:clamp(24px,4vw,38px);line-height:1.1}
.tag{color:var(--mut);margin:4px 0 0}
.langs{display:flex;gap:6px;background:rgba(255,255,255,.06);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--mut);font-weight:800;padding:8px 16px;border-radius:999px;cursor:pointer}
.langs button.on{background:var(--acc);color:#0a0f1e}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin:26px 0}
.kpi{background:rgba(255,255,255,.05);border:1px solid var(--line);border-radius:20px;padding:18px;backdrop-filter:blur(8px)}
.kpi b{display:block;font-size:clamp(26px,3.4vw,40px);line-height:1.05;background:linear-gradient(90deg,var(--acc),var(--acc2));-webkit-background-clip:text;background-clip:text;color:transparent}
.kpi span{color:var(--mut);font-size:13px}
.card{background:rgba(255,255,255,.045);border:1px solid var(--line);border-radius:24px;padding:22px;margin:16px 0;backdrop-filter:blur(8px)}
.card h2{margin:0 0 4px;font-size:22px}.sub{color:var(--mut);margin:0 0 18px}
.card h3{margin:0 0 14px}
.rows{display:flex;flex-direction:column;gap:8px}
.row{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;border-bottom:1px dashed var(--line);padding-bottom:8px;color:var(--mut)}
.row b{color:var(--txt)}
.pill{border:1px solid var(--glow,var(--acc));color:var(--glow,var(--acc));border-radius:999px;padding:2px 12px;font-size:12px;font-weight:800}
.note{color:var(--mut);font-size:14px;line-height:1.55}
footer{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;color:var(--mut);font-size:13px;margin-top:22px}
.bench{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px}.slider{display:flex;flex-direction:column;gap:8px;color:var(--mut);font-size:14px}.slider b{color:var(--txt);font-size:18px}.slider input{width:100%;accent-color:var(--acc);height:28px}.techrow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;color:var(--mut)}.pillbtn{background:rgba(255,255,255,.06);color:var(--txt);border:1px solid var(--line);border-radius:999px;padding:9px 16px;cursor:pointer;font-weight:700}.pillbtn.on{background:var(--acc);color:#14092e;border-color:var(--acc)}.eff{color:var(--mut);margin:0}.eff b{color:var(--acc);font-size:20px}
</style>
</head>
<body>
<div class="wrap">
<header class="top">
  <div class="brand"><div class="mark">1089</div>
    <div><h1 data-i18n="name">Public Lighting Lab</h1><p class="tag" data-i18n="tagline"></p></div></div>
  <nav class="langs" aria-label="Language">
    <button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button>
  </nav>
</header>
<section class="kpis">
  <div class="kpi"><b id="k1v">–</b><span data-i18n="k1"></span></div>
  <div class="kpi"><b id="k2v">–</b><span data-i18n="k2"></span></div>
  <div class="kpi"><b id="k3v">–</b><span data-i18n="k3"></span></div>
  <div class="kpi"><b id="k4v">–</b><span data-i18n="k4"></span></div>
</section>
<section class="card"><h2 data-i18n="hero"></h2><p class="sub" data-i18n="heroSub"></p><div id="hero"></div></section>
<section class="card" id="detail"></section>
<section class="card"><p class="note" data-i18n="note"></p></section>
<footer><span data-i18n="local"></span><span data-i18n="demoData"></span><span>ARA 1089 · 127.0.0.1:10890</span></footer>
</div>
<script>
var I18N = {
 "en": {
  "name": "Public Lighting Lab",
  "tagline": "Try the future of the street before buying a single lamp.",
  "hero": "Scenario bench",
  "heroSub": "Move the sliders: consumption, cost and CO₂ react instantly. Estimates, with assumptions shown.",
  "k1": "Energy / year",
  "k2": "Cost / year",
  "k3": "CO₂ / year",
  "k4": "Saving vs sodium",
  "a": "Poles",
  "b": "Dimming (%)",
  "c": "Hours per night",
  "d": "Tariff (per kWh)",
  "e": "Technology",
  "f": "Effective watts / pole",
  "led": "LED 60 W",
  "sodium": "Sodium 150 W",
  "halogen": "Halogen 250 W",
  "detail": "Three technologies, same street",
  "note": "Demo scenario is fictional and fixed. Estimates assume flat wattage per technology, linear dimming savings and 0.10 kg CO₂ per kWh — real projects need photometric design and the utility's tariff table.",
  "local": "Local & private · 127.0.0.1 only · no telemetry",
  "demoData": "Deterministic offline demo"
 },
 "pt": {
  "name": "Laboratório de Iluminação Pública",
  "tagline": "Teste o futuro da rua antes de comprar uma lâmpada.",
  "hero": "Bancada de cenários",
  "heroSub": "Mexa nos controles: consumo, custo e CO₂ reagem na hora. Estimativas, com premissas à mostra.",
  "k1": "Energia / ano",
  "k2": "Custo / ano",
  "k3": "CO₂ / ano",
  "k4": "Economia vs sódio",
  "a": "Postes",
  "b": "Dimerização (%)",
  "c": "Horas por noite",
  "d": "Tarifa (por kWh)",
  "e": "Tecnologia",
  "f": "Watts efetivos / poste",
  "led": "LED 60 W",
  "sodium": "Sódio 150 W",
  "halogen": "Halógena 250 W",
  "detail": "Três tecnologias, a mesma rua",
  "note": "Cenário da demo é fictício e fixo. As estimativas supõem potência fixa por tecnologia, economia linear da dimerização e 0,10 kg de CO₂ por kWh — projeto real exige estudo luminotécnico e a tabela tarifária da concessionária.",
  "local": "Local e privado · só 127.0.0.1 · sem telemetria",
  "demoData": "Demo offline determinística"
 },
 "es": {
  "name": "Laboratorio de Alumbrado Público",
  "tagline": "Prueba el futuro de la calle antes de comprar una lámpara.",
  "hero": "Banco de escenarios",
  "heroSub": "Mueve los controles: consumo, costo y CO₂ reaccionan al instante. Estimaciones, con supuestos a la vista.",
  "k1": "Energía / año",
  "k2": "Costo / año",
  "k3": "CO₂ / año",
  "k4": "Ahorro vs sodio",
  "a": "Postes",
  "b": "Atenuación (%)",
  "c": "Horas por noche",
  "d": "Tarifa (por kWh)",
  "e": "Tecnología",
  "f": "Vatios efectivos / poste",
  "led": "LED 60 W",
  "sodium": "Sodio 150 W",
  "halogen": "Halógena 250 W",
  "detail": "Tres tecnologías, la misma calle",
  "note": "El escenario de la demo es ficticio y fijo. Las estimaciones suponen potencia fija por tecnología, ahorro lineal de la atenuación y 0,10 kg de CO₂ por kWh — un proyecto real exige estudio luminotécnico y la tabla tarifaria de la concesionaria.",
  "local": "Local y privado · solo 127.0.0.1 · sin telemetría",
  "demoData": "Demo sin conexión determinista"
 }
};
var DEMO = {"agent": "ara1089", "reference_date": "2026-12-17", "scenario": {"poles": 1200, "technology": "led", "dimming": 30, "hours": 11.5, "tariff": 0.85, "effective_watts": 42.0, "kwh_year": 211554.0, "cost_year": 179820.9, "co2_kg_year": 21155.4, "saving_vs_sodium_pct": 72.0}, "comparison": [{"poles": 1200, "technology": "led", "dimming": 30, "hours": 11.5, "tariff": 0.85, "effective_watts": 42.0, "kwh_year": 211554.0, "cost_year": 179820.9, "co2_kg_year": 21155.4, "saving_vs_sodium_pct": 72.0}, {"poles": 1200, "technology": "sodium", "dimming": 30, "hours": 11.5, "tariff": 0.85, "effective_watts": 105.0, "kwh_year": 528885.0, "cost_year": 449552.25, "co2_kg_year": 52888.5, "saving_vs_sodium_pct": 30.0}, {"poles": 1200, "technology": "halogen", "dimming": 30, "hours": 11.5, "tariff": 0.85, "effective_watts": 175.0, "kwh_year": 881475.0, "cost_year": 749253.75, "co2_kg_year": 88147.5, "saving_vs_sodium_pct": -16.67}], "assumptions": {"watts": {"led": 60, "sodium": 150, "halogen": 250}, "co2_kg_per_kwh": 0.1}};
var lang = localStorage.getItem('ara1089-lang') || 'en';
if (!I18N[lang]) lang = 'en';
function t(k){ return I18N[lang][k] || k; }
function row(label, value){ return '<div class="row"><span>'+label+'</span><b>'+value+'</b></div>'; }
function setKpis(v){ for (var i=0;i<4;i++) document.getElementById('k'+(i+1)+'v').textContent = v[i]; }

var WATTS = {led:60, sodium:150, halogen:250};
var state = {poles:1200, technology:'led', dimming:30, hours:11.5, tariff:0.85};
function sim(s){
  var eff = WATTS[s.technology] * (1 - s.dimming/100);
  var kwh = eff/1000 * s.poles * s.hours * 365;
  var base = WATTS.sodium/1000 * s.poles * s.hours * 365;
  return {eff:eff, kwh:kwh, cost:kwh*s.tariff, co2:kwh*0.10, saving: base>0 ? (1-kwh/base)*100 : 0};
}
function fmt(n){ return n.toLocaleString(undefined,{maximumFractionDigits:0}); }
function renderHero(d){
  var r = sim(state);
  setKpis([fmt(r.kwh)+' kWh', fmt(r.cost), fmt(r.co2)+' kg', r.saving.toFixed(1)+'%']);
  var html = '<div class="bench">';
  html += slider('a','poles',100,5000,50,state.poles);
  html += slider('b','dimming',0,80,5,state.dimming);
  html += slider('c','hours',6,14,0.5,state.hours);
  html += slider('d','tariff',0.2,2,0.05,state.tariff);
  html += '<div class="techrow"><span>'+t('e')+'</span>';
  ['led','sodium','halogen'].forEach(function(k){
    html += '<button class="pillbtn'+(state.technology===k?' on':'')+'" data-tech="'+k+'">'+t(k)+'</button>';
  });
  html += '</div><p class="eff">'+t('f')+': <b>'+r.eff.toFixed(1)+' W</b></p></div>';
  document.getElementById('hero').innerHTML = html;
  Array.prototype.forEach.call(document.querySelectorAll('input[type=range]'), function(el){
    el.addEventListener('input', function(){ state[el.getAttribute('data-k')] = +el.value; renderHero(DEMO); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-tech]'), function(el){
    el.addEventListener('click', function(){ state.technology = el.getAttribute('data-tech'); renderHero(DEMO); });
  });
  var html2 = '<h3>'+t('detail')+'</h3><div class="rows">';
  ['led','sodium','halogen'].forEach(function(k){
    var s2 = {poles:state.poles, technology:k, dimming:state.dimming, hours:state.hours, tariff:state.tariff};
    var r2 = sim(s2);
    html2 += row(t(k), fmt(r2.kwh)+' kWh · '+fmt(r2.cost)+' · '+fmt(r2.co2)+' kg CO₂');
  });
  document.getElementById('detail').innerHTML = html2 + '</div>';
}
function slider(label, k, min, max, step, val){
  return '<label class="slider"><span>'+t(label)+' <b>'+val+'</b></span>'
    + '<input type="range" data-k="'+k+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></label>';
}

function renderAll(){
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
  document.title = 'ARA 1089 · ' + t('name');
  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function(el){
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function(el){
    el.classList.toggle('on', el.getAttribute('data-lang') === lang);
  });
  
  renderHero(DEMO);
}
Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function(el){
  el.addEventListener('click', function(){
    lang = el.getAttribute('data-lang');
    localStorage.setItem('ara1089-lang', lang);
    renderAll();
  });
});
renderAll();
fetch('/api/demo').then(function(r){ return r.json(); }).then(function(d){ DEMO = d; renderAll(); }).catch(function(){});
</script>
</body>
</html>
`;

export function paginaHtml(): string {
  return PAGINA;
}
