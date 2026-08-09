const PICKS=[
{id:'start',title:'Start Here',tag:'Mohit’s Cut',themes:['premieres','essential'],note:'The first slot in your plan should establish the festival conversation, not just chase the loudest premiere.'},
{id:'canada',title:'Best Canadian Bet',tag:'Canadian discovery',themes:['canadian','emerging'],note:'A Canadian title or creator with the potential to travel well beyond the festival.'},
{id:'southasian',title:'South Asian Lens',tag:'Discovery',themes:['south-asian','emerging'],note:'A South Asian story, filmmaker or performance worth tracking beyond the red carpet cycle.'},
{id:'future',title:'Future of Film',tag:'Industry signal',themes:['future','industry'],note:'The project, panel or conversation that says something useful about where filmmaking is actually heading.'},
{id:'awards',title:'The Performance to Watch',tag:'Awards radar',themes:['awards','premieres'],note:'A performance likely to keep generating conversation after Toronto.'},
{id:'risk',title:'The Risk Worth Taking',tag:'Hidden gem',themes:['hidden','documentary','midnight'],note:'The slot to spend on something you did not arrive planning to see.'},
{id:'market',title:'TIFF: The Market',tag:'Industry',themes:['industry','future'],note:'2026 adds a new business layer to the festival. Track what the market reveals about financing, rights, distribution and audience demand.'},
{id:'midnight',title:'After Dark',tag:'Midnight',themes:['midnight'],note:'Late-night programming for when TIFF becomes less schedule and more shared cultural event.'}
];

const CUT=[
{id:'cut-discuss',title:'The Film Everyone Will Discuss',note:'Not necessarily the best film — the one likely to become the festival’s reference point.'},
{id:'cut-canada',title:'Best Canadian Bet',note:'The Canadian work with the strongest mix of craft, relevance and next-step potential.'},
{id:'cut-discovery',title:'The Discovery',note:'A filmmaker, performer or film you may not know on day one but probably will later.'},
{id:'cut-risk',title:'The Risk Worth Taking',note:'The recommendation that deliberately pushes beyond your algorithmic comfort zone.'},
{id:'cut-performance',title:'Performance to Watch',note:'One performance worth following through reviews, interviews and awards chatter.'},
{id:'cut-director',title:'Director About to Break',note:'A filmmaker whose Toronto moment may be the beginning of a much larger conversation.'},
{id:'cut-industry',title:'The Industry Story',note:'The deal, technology, rights question or business shift hiding behind the movie story.'},
{id:'cut-future',title:'Future-of-Film Pick',note:'A film or conversation that opens a larger question about what cinema becomes next.'}
];

const MODE_COPY={
essential:['Essential TIFF','A concentrated mix of conversation-makers, discovery and one deliberate wildcard.'],
insider:['Industry Insider','Prioritize the business behind the screen: creators, market signals, rights, technology and the films with industry momentum.'],
awards:['Awards Watcher','Build around performances, prestige premieres and the titles most likely to stay in the conversation after Toronto.'],
canadian:['Canadian Discovery','Use the festival as a map of Canadian voices, emerging creators and stories positioned to travel.'],
future:['Future of Film','Track how AI, production technology, rights, labour, distribution and audience behaviour are reshaping cinema.'],
surprise:['Surprise Me','Break the recommendation loop. Keep one anchor and spend the rest of the day discovering what you did not know to ask for.']
};

const $=(s)=>document.querySelector(s);
const $$=(s)=>[...document.querySelectorAll(s)];
let saved=JSON.parse(localStorage.getItem('tiffbyd-saved')||'[]');

function saveState(){localStorage.setItem('tiffbyd-saved',JSON.stringify(saved));renderSaved();syncButtons()}
function toggleSaved(item){const i=saved.findIndex(x=>x.id===item.id);if(i>=0)saved.splice(i,1);else saved.push(item);saveState()}
function isSaved(id){return saved.some(x=>x.id===id)}
function syncButtons(){$$('.save-card').forEach(b=>{const yes=isSaved(b.dataset.id);b.classList.toggle('saved',yes);b.textContent=yes?'Saved ✓':'Save to My TIFF'})}
function renderSaved(){const count=$('#savedCount');if(count)count.textContent=saved.length;const list=$('#savedList');if(!list)return;list.innerHTML=saved.length?saved.map(x=>`<div class="saved-item"><strong>${x.title}</strong><small>${x.tag||'My TIFF'}</small></div>`).join(''):'<p>Your saved festival signals will appear here.</p>'}
function makeCard(item){return `<article class="recommendation-card"><span class="tag">${item.tag}</span><h4>${item.title}</h4><p>${item.note}</p><button class="save-card" data-id="${item.id}" type="button">${isSaved(item.id)?'Saved ✓':'Save to My TIFF'}</button></article>`}
function attachSaveHandlers(root=document){root.querySelectorAll('.save-card').forEach(btn=>btn.onclick=()=>{const all=[...PICKS,...CUT.map(x=>({...x,tag:'Mohit’s Cut'}))];const item=all.find(x=>x.id===btn.dataset.id);if(item)toggleSaved(item)})}
function renderCut(){const grid=$('#cutGrid');if(!grid)return;grid.innerHTML=CUT.map((x,i)=>`<article class="cut-card"><span class="number">0${i+1}</span><h3>${x.title}</h3><p>${x.note}</p><button class="save-card" data-id="${x.id}" type="button">${isSaved(x.id)?'Saved ✓':'Save to My TIFF'}</button></article>`).join('');attachSaveHandlers(grid)}
function buildRecommendations(interests,mode){let scores=PICKS.map((p,index)=>({p,score:p.themes.reduce((n,t)=>n+(interests.includes(t)?3:0),0)+(p.themes.includes(mode)?4:0)+(8-index)*.02}));if(mode==='surprise')scores=scores.map(x=>({...x,score:Math.random()*5+x.score*.2}));return scores.sort((a,b)=>b.score-a.score).slice(0,6).map(x=>x.p)}
function submitBuilder(e){e.preventDefault();const interests=$$('#interestChips input:checked').map(x=>x.value);const mode=$('#modeSelect').value;const time=$('input[name="time"]:checked')?.value||'one-day';const [title,copy]=MODE_COPY[mode];const dashboard=$('#dashboard');$('#dashboardTitle').textContent=title;const timeCopy={one-day:'one focused day',weekend:'a festival weekend',several:'several festival days',remote:'a remote-following plan'}[time];$('#dashboardSummary').textContent=`Built for ${timeCopy}${interests.length?` with ${interests.length} signals shaping the mix`:''}. ${copy}`;const recs=buildRecommendations(interests,mode);$('#recommendationGrid').innerHTML=recs.map(makeCard).join('');dashboard.classList.remove('hidden');attachSaveHandlers(dashboard);dashboard.scrollIntoView({behavior:'smooth',block:'start'});localStorage.setItem('tiffbyd-profile',JSON.stringify({interests,mode,time}))}
function restoreProfile(){try{const p=JSON.parse(localStorage.getItem('tiffbyd-profile'));if(!p)return;p.interests?.forEach(v=>{const input=$(`#interestChips input[value="${v}"]`);if(input)input.checked=true});if(p.mode&&$('#modeSelect'))$('#modeSelect').value=p.mode;const r=$(`input[name="time"][value="${p.time}"]`);if(r)r.checked=true}catch{}}
function openDrawer(){renderSaved();$('#savedDrawer')?.classList.add('open');$('#drawerBackdrop')?.classList.add('open');$('#savedDrawer')?.setAttribute('aria-hidden','false')}
function closeDrawer(){$('#savedDrawer')?.classList.remove('open');$('#drawerBackdrop')?.classList.remove('open');$('#savedDrawer')?.setAttribute('aria-hidden','true')}

document.addEventListener('DOMContentLoaded',()=>{
 renderCut();renderSaved();restoreProfile();
 $('#tiffBuilder')?.addEventListener('submit',submitBuilder);
 $('#rebuildButton')?.addEventListener('click',()=>{window.scrollTo({top:$('#design').offsetTop-70,behavior:'smooth'});$('#dashboard')?.classList.add('hidden')});
 $('#savedButton')?.addEventListener('click',openDrawer);$('#closeDrawer')?.addEventListener('click',closeDrawer);$('#drawerBackdrop')?.addEventListener('click',closeDrawer);
 $('#clearSaved')?.addEventListener('click',()=>{saved=[];saveState()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDrawer()});
});