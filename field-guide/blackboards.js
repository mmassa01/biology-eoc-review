(() => {
  'use strict';
  const directory = new URL('./assets/blackboards/', document.currentScript.src);
  const data = window.BiologyBoardData;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
  const attemptCounts = new WeakMap();
  const skillBoard = {
    SB1a:'cell-parts', SB1b:'cells/division', SB1c:'molecules', SB1d:'osmosis', SB1e:'cells/light',
    SB2a:'genetics/gene', SB2b:'genetics/meiosis', SB2c:'biotech-evidence',
    SB3a:'genetics/meiosis', SB3b:'pea', SB3c:'reproduction',
    SB4a:'classification/microscope', SB4b:'classification', SB4c:'classification/microscope',
    SB5a:'population', SB5b:'ecology/food-web', SB5c:'ecology', SB5d:'ecology/runoff', SB5e:'tolerance',
    SB6a:'evolution/fossils', SB6b:'evolution/speciation', SB6c:'evolution/fossils', SB6d:'evolution/chance', SB6e:'evolution/resistance'
  };
  const fallback = {cells:'osmosis',genetics:'pea',classification:'classification',ecology:'ecology',evolution:'evolution'};
  function resolve(key) {
    const value = skillBoard[key] || key;
    return Object.hasOwn(data,value) ? value : fallback[String(key).split('/')[0]];
  }
  function cueKey(cue) {
    if (!cue) return null;
    if (cue === 'osmosis-balance' || cue === 'osmosis-stops') return 'balance';
    if (cue.startsWith('osmosis-')) return 'osmosis';
    if (cue === 'design-duration') return 'duration';
    if (cue.startsWith('design-')) return 'design';
    if (cue.startsWith('lab-')) return 'mass';
    if (/^(cite|citation|writing|read)-/.test(cue)) return 'cite';
    return null;
  }
  const mass = n => Number.isFinite(n) ? Number(n).toFixed(2)+' g' : 'Pending';
  function marshRows(state, key) {
    if (key === 'design' || key === 'duration') {
      return state.lab?.design?.result?.rows?.map((r,i)=>['Cup '+ 'ABC'[i],r.salt+'% salt · '+r.duration+' minutes']) || [];
    }
    if (key !== 'mass' && key !== 'osmosis' && key !== 'cite') return [];
    const rows = state.lab?.guided?.rows;
    return [['fresh','A · Fresh'],['salt','B · Saltier']].filter(([id])=>Number.isFinite(rows?.[id]?.after))
      .map(([id,title])=>[title,mass(rows[id].before)+' to '+mass(rows[id].after)]);
  }
  function peaRows(state) {
    if (state.test?.tester !== 'yy') return [];
    return (state.test.rows || []).map((row,i)=>['Green tester · Tray '+(i+1),row.green+' green out of '+(row.green+row.yellow)]);
  }
  function valueRows(rows) {
    if (!rows?.length) return '';
    return '<dl class="bio-board-data">'+rows.map(([label,value])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl>';
  }
  const diagramLabels = {
    'cell-parts':['DNA instructions','Make and sort','Deliver protein'],
    molecules:['Molecular structure','Interactions','Biological job'],
    'biotech-evidence':['Sample','Genetic match','Supported conclusion'],
    reproduction:['Reproductive strategy','Same environment','Descendants and variation'],
    population:['Proposed limiting factor','Matched comparison','Population over time'],
    tolerance:['Measured level','Adult survival','Reproduction'],
    mass:['Mass before','Same tissue','Mass after'],
    design:['Change salt','Hold time constant','Compare mass change'],
    duration:['Same time','Supported preset','Recorded results'],
    cite:['Claim','Data and source','Reasoning'],
    'pea-pattern':['Predicted chance','Tray 1 and Tray 2','Combined result'],
    classification:['Match magnification','Compare wing scales','Trace branch point'],
    ecology:['Redfish field clue','Tank oxygen readings','Possible explanation'],
    evolution:['Starting population','Survival and reproduction','Next generation'],
    'cells/light':['Light or dark','Photosynthesis and respiration','Net CO₂ change'],
    'cells/bubble':['Catalase treatment','Oxygen released','Measured foam'],
    'cells/division':['Copy DNA','Track divisions','Compare daughter cells'],
    'genetics/gene':['DNA','RNA and protein','Pigment'],
    'genetics/decisions':['Compare groups','Survival pattern','Test another explanation'],
    'classification/wingprint':['Same wing region','Compare scales','Trace branch point'],
    'classification/microscope':['Nucleus','Ribosomes','Host dependence'],
    'ecology/runoff':['Garden setup','Nitrate and oxygen','Evaluate the plan'],
    'ecology/food-web':['Resource','Consumer','Changes through the web'],
    'evolution/chance':['Starting population','Chance sample','Trait frequency'],
    'evolution/fossils':['Fossil layer','Shared structures','Test relationship'],
    'evolution/speciation':['Separated groups','Differences accumulate','Check reproduction'],
    'evolution/resistance':['Variation before treatment','Survivors reproduce','Frequency can rise']
  };
  function flow(labels) {
    return '<ol class="bio-board-flow" aria-label="Visual overview">'+
      labels.map(label=>'<li>'+esc(label)+'</li>').join('')+'</ol>';
  }
  function drawing(key) {
    if (key === 'osmosis' || key === 'balance') {
      const balance = key === 'balance';
      return '<figure class="bio-board-drawing '+(balance?'is-balanced':'')+'"><div class="bio-board-cell" aria-hidden="true"><span class="bio-board-contents">Cell contents</span></div><div class="bio-board-rates">'+
        '<span class="flow-out"><b>Out →</b> '+(balance?'Same rate':'More water')+'</span><span class="flow-in"><b>← In</b> '+(balance?'Same rate':'Some water')+'</span></div>'+
        '<figcaption>Teaching model. The outer outline is the rigid cell wall. '+(balance?'Water moves both ways at equal rates.':'More water leaves than enters in this saltier solution.')+'</figcaption></figure>';
    }
    if (key === 'pea' || key === 'genetics/meiosis') {
      return '<div class="bio-board-alleles" aria-label="Two parents pass one allele each"><span>One copy<br>from parent 1</span><b aria-hidden="true">+</b><span>One copy<br>from parent 2</span><b aria-hidden="true">→</b><span>Two copies<br>in the offspring</span></div>';
    }
    return diagramLabels[key] ? flow(diagramLabels[key]) : '';
  }
  function markup(requested, opts = {}) {
    const key = resolve(requested);
    const board = data[key];
    if (!board) return '';
    const label = opts.lesson ? 'Blackboard · Think it through' : 'Show me why · Blackboard';
    const sound = new URL(key.replace('/','-')+'.mp3',directory).href;
    const phases = board.steps.map(([title],i)=>'<button type="button" aria-pressed="'+(i===0)+'" data-bio-board-step="'+i+'"><span aria-hidden="true">'+(i+1)+'</span>'+esc(title)+'</button>').join('');
    const bodies = board.steps.map(([title,copy],i)=>'<div class="bio-board-detail" data-bio-board-detail="'+i+'" '+(i?'hidden':'')+'><strong>'+esc(title)+'</strong><p>'+esc(copy)+'</p></div>').join('');
    return '<details class="biology-blackboard" '+(opts.open?'open':'')+'><summary>'+label+'</summary><div class="bio-board-surface"><h3>'+esc(board.title)+'</h3>'+
      (opts.clue?'<p class="bio-board-clue"><strong>Look here again.</strong> '+esc(opts.clue)+'</p>':'')+
      (opts.selected?'<p class="bio-board-clue"><strong>Your selected evidence.</strong> '+esc(opts.selected)+'</p>':'')+
      drawing(key)+valueRows(opts.rows)+'<div class="bio-board-steps" role="group" aria-label="Reveal one idea at a time">'+phases+'</div>'+bodies+
      '<p class="bio-board-question">'+esc(board.prompt)+'</p><details class="bio-board-voice"><summary>Hear the explanation with Voicebox</summary><audio controls preload="none" aria-label="Blackboard explanation" src="'+esc(sound)+'"></audio><p>'+esc(board.voice || board.steps.map(([,text])=>text).join(' '))+'</p></details></div></details>';
  }
  function clear(host) {
    if(host?.nextElementSibling?.classList.contains('biology-blackboard'))host.nextElementSibling.remove();
  }
  function show(host, key, opts={}) {
    if (!host || !resolve(key)) return;
    clear(host);
    const counts = attemptCounts.get(host) || {};
    const step = opts.scope || key;
    counts[step] = (counts[step] || 0)+1;
    attemptCounts.set(host,counts);
    host.insertAdjacentHTML('afterend',markup(key,{...opts,open:opts.open ?? ((opts.attempts ?? counts[step]) >= 2)}));
  }
  document.addEventListener('click', event=>{
    const button = event.target.closest?.('[data-bio-board-step]');
    if (!button) return;
    const host=button.closest('.biology-blackboard');
    host.querySelectorAll('[data-bio-board-step]').forEach(control=>control.setAttribute('aria-pressed',String(control===button)));
    host.querySelectorAll('[data-bio-board-detail]').forEach(detail=>detail.hidden=detail.dataset.bioBoardDetail!==button.dataset.bioBoardStep);
  });
  window.BiologyBlackboard = {markup,show,clear,cueKey,marshRows,peaRows,resolve};
})();
