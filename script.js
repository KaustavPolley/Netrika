const $ = (s) => document.querySelector(s);
const stage = $('#visionStage'), scene = $('#sampleScene'), intensity = $('#intensity');
const title = $('#simTitle'), description = $('#simDescription'), label = $('#intensityLabel'), value = $('#intensityValue'), caption = $('#stageCaption'), reflect = $('#reflectText');
const tunnel = $('.tunnel-mask'), central = $('.central-mask'), blind = $('.blind-mask'), glare = $('.glare-layer');
const settings = {
 blur:{title:'Blurred vision',description:'Edges and details become less distinct, as they may with some uncorrected refractive errors or other eye conditions.',label:'Blur intensity',caption:'Move the slider to adjust the blur.',reflect:'What details became harder to recognise? Think about reading signs, identifying objects or navigating an unfamiliar place.'},
 tunnel:{title:'Tunnel vision',description:'Peripheral vision is narrowed in this simplified demonstration. Some people with visual-field loss may have difficulty noticing objects to the side.',label:'Field narrowing',caption:'The visible area narrows as the slider increases.',reflect:'What might be missed outside the central field? Consider crowded corridors, stairs and approaching movement.'},
 central:{title:'Central vision loss',description:'A central area is obscured to illustrate how central vision loss can affect detail tasks such as reading or recognising faces.',label:'Central area size',caption:'Increase the size of the central obscured area.',reflect:'How might reading small print or recognising a face change when central detail is missing?'},
 colour:{title:'Colour vision difference',description:'This preview uses a simplified colour-filter effect. Real colour-vision differences vary and are not all represented by one filter.',label:'Filter strength',caption:'Adjust the strength of the colour filter.',reflect:'Could colour alone communicate important information? Good design also uses labels, shapes and patterns.'},
 glare:{title:'Cataract & glare',description:'A bright haze and reduced contrast are used to demonstrate one possible visual difficulty associated with cataract. Experiences vary.',label:'Haze / glare',caption:'Increase the haze to reduce contrast and clarity.',reflect:'Think about bright sunlight, headlights and low-contrast text. How can environments and interfaces reduce glare?'},
 blind:{title:'Complete blindness — digital experience',description:'The visual preview is hidden to invite reflection on non-visual access. Blind people use many different strategies and technologies.',label:'Screen visibility',caption:'This mode hides the visual scene; use the description button below.',reflect:'Could you use this page with a keyboard and screen reader? Accessible structure and meaningful text alternatives matter.'}
};
let current='blur';
function apply(){const n=Number(intensity.value),s=settings[current];value.textContent=n;scene.style.filter='none';tunnel.style.display='none';central.style.display='none';blind.style.display='none';glare.style.display='none';
 if(current==='blur') scene.style.filter=`blur(${n*1.05}px)`;
 if(current==='tunnel'){tunnel.style.display='block';tunnel.style.background=`radial-gradient(ellipse at center, transparent 0%, transparent ${Math.max(5,48-n*3.5)}%, rgba(0,0,0,.96) ${Math.max(15,58-n*2.5)}%)`;}
 if(current==='central'){central.style.display='block';central.style.background=`radial-gradient(circle at center, transparent 0%, transparent ${Math.max(2,23-n*1.4)}%, rgba(0,0,0,.97) ${Math.max(6,30-n*1.1)}%)`;}
 if(current==='colour') scene.style.filter=`grayscale(${n*7}%) sepia(${n*2}%) hue-rotate(${n*3}deg) saturate(${Math.max(.25,1-n*.065)})`;
 if(current==='glare'){glare.style.display='block';glare.style.background=`rgba(255,255,230,${n*.075})`;scene.style.filter=`contrast(${1-n*.045}) saturate(${1-n*.035})`;}
 if(current==='blind'){blind.style.display='flex';blind.style.opacity=String(.35+n*.065);}
 caption.textContent=s.caption;
}
function choose(key){current=key;const s=settings[key];title.textContent=s.title;description.textContent=s.description;label.textContent=s.label;reflect.textContent=s.reflect;intensity.value=key==='blind'?10:5;document.querySelectorAll('.sim-tab').forEach(b=>{const active=b.dataset.sim===key;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));});apply();}
document.querySelectorAll('.sim-tab').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.sim)));
intensity.addEventListener('input',apply);$('#resetSim').addEventListener('click',()=>{intensity.value=current==='blind'?10:5;apply();});
$('#describeBtn').addEventListener('click',()=>{const text=`Netrika simulation: ${settings[current].title}. ${settings[current].description} ${settings[current].reflect}`;if('speechSynthesis'in window){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(text));}else{alert(text);}});
const menu=$('.menu'),nav=$('.topbar nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'✕':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';}));
choose('blur');
