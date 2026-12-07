import './style.css';

const venus = { gravity: 8.87, earthGravity: 9.82, diameter: 12104, temperature: 464, pressure: 92 };
const ratio = venus.gravity / venus.earthGravity;
const app = document.querySelector<HTMLDivElement>('#app')!;

app.innerHTML = `
<header class="topbar"><a class="brand" href="#top" aria-label="Veny início"><img src="/assets/veny-logo.png" alt="Ilustração do planeta Vênus"/><span>veny<span class="dot">.</span></span></a><nav><a href="#explorar">Explorar</a><a href="#comparar">Comparar</a><a href="#sobre">Sobre Vênus</a></nav><span class="live"><i></i> LAB PLANETÁRIO</span></header>
<main id="top"><section class="hero" id="explorar"><div class="hero-copy"><div class="eyebrow"><span>01</span> • O PLANETA VIZINHO</div><h1>Um mundo<br/>de <em>extremos.</em></h1><p>Chegue mais perto de Vênus. Explore um planeta rochoso onde nuvens espessas escondem uma superfície quente, densa e fascinante.</p><a class="button" href="#comparar">Começar a explorar <span>↘</span></a><div class="hero-facts"><div><strong>12.104 <small>km</small></strong><span>DIÂMETRO</span></div><div><strong>464<small>°C</small></strong><span>TEMPERATURA MÉDIA</span></div><div><strong>92 <small>bar</small></strong><span>PRESSÃO SUPERFICIAL</span></div></div></div><div class="planet-scene"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="planet"><div class="cloud c1"></div><div class="cloud c2"></div><div class="cloud c3"></div></div><div class="planet-label"><span>VÊNUS</span><small>2º planeta a partir do Sol</small></div><div class="orbit-note">ATMOSFERA DE CO₂ <b>96,5%</b></div></div></section>
<section class="compare section" id="comparar"><div class="section-head"><div><div class="eyebrow"><span>02</span> • TERRA × VÊNUS</div><h2>Dois mundos,<br/><em>uma origem rochosa.</em></h2></div><p>Vênus e Terra têm tamanhos parecidos. Mas suas condições na superfície contam histórias muito diferentes.</p></div><div class="compare-grid"><article class="planet-card earth-card"><div class="card-top"><span>TERRA</span><span>01 / 02</span></div><div class="mini-planet earth"></div><div class="stat"><span>Gravidade</span><strong>9,82 <small>m/s²</small></strong></div><div class="stat"><span>Pressão ao nível do mar</span><strong>1 <small>bar</small></strong></div><div class="stat"><span>Temperatura média</span><strong>15 <small>°C</small></strong></div></article><article class="planet-card venus-card"><div class="card-top"><span>VÊNUS</span><span>02 / 02</span></div><div class="mini-planet venus-small"></div><div class="stat"><span>Gravidade</span><strong>8,87 <small>m/s²</small></strong></div><div class="stat"><span>Pressão na superfície</span><strong>92 <small>bar</small></strong></div><div class="stat"><span>Temperatura média</span><strong>464 <small>°C</small></strong></div></article><div class="insight"><span class="spark">✦</span><div><b>Quase do mesmo tamanho.</b><p>O diâmetro de Vênus é cerca de 95% do diâmetro da Terra. Ainda assim, a atmosfera venusiana cria uma pressão esmagadora.</p></div></div></div></section>
<section class="calculator section"><div class="calc-copy"><div class="eyebrow"><span>03</span> • CALCULADORA DE GRAVIDADE</div><h2>Quanto você<br/>pesaria em <em>Vênus?</em></h2><p>Sua massa permanece igual. O que muda é o peso sentido pela gravidade do planeta.</p><div class="mass-entry"><label for="massInput">Sua massa corporal</label><div class="mass-input-wrap"><input id="massInput" type="number" min="1" max="300" step="1" value="70" inputmode="decimal"/><span>kg</span></div></div><input id="mass" type="range" min="1" max="300" value="70" aria-label="Ajuste sua massa corporal em quilogramas"/><div class="range-labels"><span>1 kg</span><span>300 kg</span></div><div class="mass-presets" role="group" aria-label="Massas de exemplo"><button type="button" data-mass="50">50 kg</button><button type="button" data-mass="70">70 kg</button><button type="button" data-mass="100">100 kg</button><button type="button" data-mass="150">150 kg</button></div></div><div class="result-card"><span class="result-label">LEITURA APROXIMADA DA BALANÇA</span><div class="result"><strong id="venusWeight">63,0</strong><small>kg</small></div><div class="result-rule"></div><div class="formula">peso em Vênus ≈ massa × <b>0,903</b></div><div class="force-compare"><div class="force-row"><span>Terra <b id="earthForce">687 N</b></span><i class="force-track"><b id="earthForceBar"></b></i></div><div class="force-row venus-force"><span>Vênus <b id="venusForce">621 N</b></span><i class="force-track"><b id="venusForceBar"></b></i></div></div><p>A massa não muda; estas barras mostram a força gravitacional estimada em cada planeta.</p><span class="result-foot">A massa do seu corpo não muda.</span></div></section>
<section class="fact-strip" id="sobre"><div><span>01</span><b>Planeta rochoso</b><small>Com superfície sólida</small></div><div><span>02</span><b>Atmosfera densa</b><small>Dominada por dióxido de carbono</small></div><div><span>03</span><b>Efeito estufa intenso</b><small>O calor fica preso na atmosfera</small></div><div><span>04</span><b>Rotação retrógrada</b><small>Gira no sentido oposto à maioria</small></div></section>
</main><footer><a class="brand footer-brand" href="#top"><img src="/assets/veny-logo.png" alt=""/><span>veny<span class="dot">.</span></span></a><span>Uma pequena janela para um mundo extremo.</span><a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html" target="_blank" rel="noreferrer">Dados: NASA NSSDC ↗</a></footer>`;

const massRange = document.querySelector<HTMLInputElement>('#mass')!;
const massInput = document.querySelector<HTMLInputElement>('#massInput')!;
const massOut = document.querySelector<HTMLOutputElement>('#massOut')!;
const venusWeightOut = document.querySelector<HTMLElement>('#venusWeight')!;
const earthForceOut = document.querySelector<HTMLElement>('#earthForce')!;
const venusForceOut = document.querySelector<HTMLElement>('#venusForce')!;
const earthForceBar = document.querySelector<HTMLElement>('#earthForceBar')!;
const venusForceBar = document.querySelector<HTMLElement>('#venusForceBar')!;
const massLocale = (n: number) => n.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
function updateWeight(value = Number(massRange.value)) {
  const clamped = Math.min(300, Math.max(1, Number.isFinite(value) ? value : 1));
  massRange.value = String(clamped); massInput.value = String(clamped); massOut.value = String(clamped);
  venusWeightOut.textContent = massLocale(clamped * ratio);
  const earthN = clamped * 9.82; const venusN = clamped * 8.87;
  earthForceOut.textContent = `${massLocale(earthN)} N`; venusForceOut.textContent = `${massLocale(venusN)} N`;
  const width = clamped / 300 * 100;
  earthForceBar.style.width = `${width}%`; venusForceBar.style.width = `${width * ratio}%`;
  massRange.style.setProperty('--range', `${(clamped - 1) / 299 * 100}%`);
  document.querySelectorAll<HTMLButtonElement>('.mass-presets button').forEach((button) => { const active = Number(button.dataset.mass) === clamped; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
}
massRange.addEventListener('input', () => updateWeight());
massInput.addEventListener('input', () => { if (massInput.value !== '') updateWeight(Number(massInput.value)); });
massInput.addEventListener('change', () => updateWeight(Number(massInput.value)));
document.querySelectorAll<HTMLButtonElement>('.mass-presets button').forEach((button) => button.addEventListener('click', () => updateWeight(Number(button.dataset.mass))));
updateWeight();
