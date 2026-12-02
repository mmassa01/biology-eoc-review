import './eoc-checkpoint.js?v=blackboards1';
import {fieldGuideOrigin as fieldGuide,inFieldGuide} from './legacy-progress.js?v=4';

const cueRoot = fieldGuide + '/assets/eoc-chapters';
const mass = reading => reading.toFixed(2) + ' g';

export const eocChapter = {
  marsh: fieldGuide + '/chapter.html?case=cells/light',
  pea: fieldGuide + '/chapter.html?case=genetics/meiosis',
};
export function progressReturn(receipt, target = fieldGuide + '/') {
  const screen = target === fieldGuide + '/' ? 'results' : 'lab-return';
  if (inFieldGuide) return screen === 'results' ? target+'#results' : target;
  if (!receipt || (receipt.stage === 'start' && !receipt.resetAt)) return `${target}#${screen}`;
  const {id,stage,result,updatedAt,resetAt} = receipt;
  const params = new URLSearchParams({legacy:id,stage,updatedAt,resetAt});
  if (result) params.set('result',result);
  return `${target}#${screen}?${params}`;
}

export function marshEocCase(dataset) {
  const samples = dataset.groups.flatMap(group => group.samples);
  const sample = samples.find(piece => piece.after < piece.before) ?? samples.at(-1);
  const readings = `${mass(sample.before)} before soaking and ${mass(sample.after)} after soaking`;
  const change = Math.sign(sample.after - sample.before);
  const choices = [
    {label:'The wet tissue took in more water than it lost during the soak.', hint: change < 0
      ? 'A mass loss supports net water leaving the tissue. Compare the beginning and ending readings.'
      : 'If more water entered than left, the final mass would be higher. Compare both readings.', audio:change < 0 ? 0 : null},
    {label:'The tissue lost more water than it took in during the soak.', hint:'A lower final mass would support that claim. Compare both readings for this sample.'},
    {label:change < 0 ? 'Because the grass grew in wet ground, the tissue cannot have lost water.' : 'There was no detectable net change in the amount of water in the tissue.', hint: change < 0
      ? 'Wet soil can still be salty. Use the change in mass rather than the appearance of the mud.'
      : 'Use the balance readings to check whether the sample gained mass.', audio:change < 0 ? 1 : null},
  ];
  return {
    key:dataset.key,
    caption:dataset.kind === 'trial' ? 'Your simulated lab measurements' : 'Example simulated lab measurements',
    headers:['Sample','Salt','Mass before','Mass after'],
    rows:samples.map(piece => [piece.id, piece.salt + '%', mass(piece.before), mass(piece.after)]),
    questions:{
      claim:{
        question:`What does the mass change for sample ${sample.id} support?`,
        options:choices,
        answer:change < 0 ? 1 : change > 0 ? 0 : 2,
      },
      evidence:{
        question:`Which notebook evidence best supports your claim about sample ${sample.id}?`,
        options:[
          {label:`Before soaking, sample ${sample.id} was placed on the balance and weighed ${mass(sample.before)}.`, hint:'An initial reading by itself cannot show which way water moved. Use both measurements.',audio:2},
          {label:`Sample ${sample.id} measured ${readings}.`},
          {label:'The field team found wet, muddy soil around the plants where they collected the grass sample.', hint:'Muddy water is an observation, not a measurement of water movement through the plant tissue.',audio:3},
        ],
        answer:1,
      },
    },
  };
}

export function peaEocCase(test) {
  const saved = test?.tester === 'yy' && test.rows?.some(tray => tray.green > 0);
  const rows = saved ? test.rows : [{yellow:10,green:6,count:16},{yellow:9,green:7,count:16}];
  const index = rows.findIndex(tray => tray.green > 0);
  return {
    key:JSON.stringify([Boolean(saved),rows.map(({yellow,green})=>[yellow,green])]),
    caption:saved ? 'Your simulated test cross with a yy tester' : 'Example simulated test cross with a yy tester',
    headers:['Tray','Yellow seeds','Green seeds'],
    rows:rows.map((tray,i)=>[i+1,tray.yellow,tray.green]),
    questions:{
      claim:{
        question:'What does a green seed from the test cross reveal about the yellow mystery parent?',
        options:[
          {label:'The yellow mystery parent is YY because it passed a Y allele to the green seed.',hint:'A green seed must get a lowercase y from each parent. The yellow plant had to supply one of them.',audio:0},
          {label:'The yellow mystery parent could have either genotype, even after a green seed appears.',hint:'Yellow appearance can come from two possible genotypes. The green seed is the clue that separates them.',audio:1},
          {label:'The yellow mystery parent is Yy because it passed a y allele to the green seed.'},
        ],
        answer:2,
      },
      evidence:{
        question:'Which recorded result lets you distinguish the yellow parent’s genotype?',
        options:[
          {label:`Tray ${index+1} contained ${rows[index].yellow} yellow seeds. Each yellow seed got at least one Y from the mystery parent.`,hint:'A yellow outcome can come from more than one genotype. Find the outcome that must have two lowercase y alleles.',audio:2},
          {label:`Tray ${index+1} contained ${rows[index].green} green ${rows[index].green === 1 ? 'seed' : 'seeds'}. Each green seed needed a y from each parent.`},
          {label:`The lab notebook includes results for ${rows.length} test ${rows.length === 1 ? 'tray' : 'trays'}. That count alone identifies the mystery parent’s genotype.`,hint:'The number of trays shows how many times you ran the test. The color result is what helps you infer the hidden allele.',audio:3},
        ],
        answer:1,
      },
    },
  };
}

export function renderLegacyEoc({root, id, activity, state, save, onDone, buttonLabel, escape, beforeHint}) {
  const progress = state.eocCheckpoint?.key === activity.key ? state.eocCheckpoint : {key:activity.key};
  const escaped = escape;
  root.innerHTML = `<section class="eoc-section">
    <h1>EOC checkpoint</h1>
    <p>Answer both parts using the evidence from the lab notebook.</p>
    <details class="eoc-read-aloud"><summary>Hear Voicebox directions</summary>
      <audio controls preload="none" aria-label="Voicebox directions for the EOC checkpoint" src="${cueRoot}/checkpoint.mp3"></audio>
    </details>
    <div class="eoc-notebook" role="region" aria-label="Lab notebook" tabindex="0">
      <table><caption>${escaped(activity.caption)}</caption>
        <thead><tr>${activity.headers.map(item=>`<th scope="col">${escaped(item)}</th>`).join('')}</tr></thead>
        <tbody>${activity.rows.map(row=>`<tr><th scope="row">${escaped(row[0])}</th>${row.slice(1).map(item=>`<td>${escaped(item)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>
    <div class="eoc-question"></div>
  </section>`;
  const host = root.querySelector('.eoc-question');
  window.EOCCheckpoint.mount(host, {
    questions:activity.questions,
    board:id === 'pea' ? 'pea' : 'mass',
    boardOptions:()=>({rows:activity.rows.map(([label,...values])=>[label,values.join(' · ')])}),
    startAt:progress.part,
    buttonLabel,
    pause:() => {
      root.querySelectorAll('audio').forEach(audio=>audio.pause());
      beforeHint?.();
    },
    voice:(part,index) => {
      const cue = activity.questions[part].options[index].audio;
      return cue == null ? null : `${cueRoot}/mission-${id}/hint-${cue}.mp3`;
    },
    confirmedPart:progress.confirmedPart,
    onCorrect:part=>{state.eocCheckpoint={key:activity.key,part,confirmedPart:part};save();},
    onPart:part => {state.eocCheckpoint = {key:activity.key,part}; save();},
    onDone:() => {state.eocCheckpoint = {key:activity.key,complete:true}; onDone();},
  });
}
