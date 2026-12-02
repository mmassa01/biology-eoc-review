(() => {
  'use strict';

  const {lessons, domains, diagnostic, mixed, captions = {}} = window.FIELD_GUIDE;
  const main = document.getElementById('content');
  const storageStatus = document.getElementById('storage-status');
  const storageKey = 'biology-eoc-field-guide/1';
  let renderedHash = null;
  const byId = Object.assign(Object.create(null), Object.fromEntries(lessons.map(lesson => [lesson.id, lesson])));
  const initial = {seen:{}, guided:{}, independent:{}, answers:{checkin:{}, mixed:{}, short:{}}, reports:{}, labRuns:{}};
  let state = structuredClone(initial);
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.answers && saved?.reports) state = {...state, ...saved, answers:{...initial.answers,...saved.answers}};
  } catch {}

  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const byDomain = domain => lessons.filter(item => domain.standards.includes(item.id.slice(0,3)));
  const domainOf = id => domains.find(domain => domain.standards.includes(id.slice(0,3)));
  const button = (label, action, primary = false) => `<button type="button" class="${primary ? 'btn' : 'secondary'}" data-action="${action}">${label}</button>`;
  const link = (label, route, primary = false) => `<a class="${primary ? 'btn' : 'secondary'}" href="#${route}">${label}</a>`;
  const progressCount = domain => (domain ? byDomain(domain) : lessons).filter(lesson => state.independent[lesson.id]?.correct).length;
  const asset = (name, extension) => `assets/${name}.${extension}`;
  const investigations = [
    {topic:'cells', name:'Marsh Rescue', skill:'Osmosis', slug:'marsh-rescue', url:'labs/marsh-rescue.html', preview:'assets/marsh-rescue-preview', question:'Why is grass wilting in wet mud?'},
    {topic:'genetics', name:'Pea Pod Mystery', skill:'Genetics', slug:'pea-pod-mystery', url:'labs/pea-pod-mystery.html', preview:'assets/pea-pod-mystery-preview', question:'Can a yellow seed hide a green allele?'},
    {topic:'classification', name:'The Wingprint Mystery', skill:'Classification and phylogeny', slug:'wingprint', url:'investigation.html?lab=classification', preview:'assets/investigations/classification/opening', question:'Which insects are most closely related?'},
    {topic:'ecology', name:'The Creek Went Quiet', skill:'Ecology', slug:'creek', url:'investigation.html?lab=ecology', preview:'assets/investigations/ecology/opening', question:'Could runoff drive fish away from a tidal creek?'},
    {topic:'evolution', name:'The Finch Beak Challenge', skill:'Evolution', slug:'finch', url:'investigation.html?lab=evolution', preview:'assets/investigations/evolution/opening', question:'When a drought changes the seeds, which beak traits become more common?'},
  ];
  const paths = window.EOC_CHAPTERS;
  const tracker = window.EOCProgress;
  const pathOrder = ['ecology','genetics','cells','evolution','classification'];
  const legacyId = {cells:'marsh',genetics:'pea'};
  const mainChapters = topic => paths[topic].filter(item=>item.id !== 'wingprint');
  const chapterHref = (topic,id) => `chapter.html?case=${topic}/${id}`;
  const finalSkills = ['SB1d','SB1e','SB2a','SB3b','SB4a','SB5a','SB5b','SB5d','SB6c','SB6d'];
  const finalItems = window.EOC_FINAL_ITEMS;
  const oldFinalItems = finalSkills.map(skill=>mixed.find(item=>item.skill===skill));
  const quizLabels = {checkin:'Review check-in',mixed:'Full question bank',short:'Quick exit check'};
  const practiceLink = (label = 'Open EOC practice tests') => `<a class="btn" href="practice-test.html">${label}</a>`;
  const wrap = (body, small = true) => `<div class="wrap${small ? ' small-wrap' : ''}">${body}</div>`;
  const title = (text, eyebrow = '') => `${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}<h1 class="page-title">${esc(text)}</h1>`;

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      storageStatus.textContent = 'Progress saved on this device';
    } catch {storageStatus.textContent = 'Progress is available for this session';}
  }

  const oldAnswers = state.reports.short ?? state.answers.short;
  if (oldFinalItems.some(item=>Object.hasOwn(oldAnswers,item.id))) {
    state.priorFinal = {
      answers:oldAnswers,
      submitted:!!state.reports.short,
      correct:oldFinalItems.filter(item=>oldAnswers[item.id] === item.key).length,
      answered:oldFinalItems.filter(item=>Object.hasOwn(oldAnswers,item.id)).length,
    };
    delete state.reports.short;
    state.answers.short = {};
    save();
  }

  function progress(domain) {
    const total = domain ? byDomain(domain).length : lessons.length;
    const done = progressCount(domain);
    return `<div class="bar"><progress value="${done}" max="${total}" aria-label="Correct independent skill checks"></progress><span>${done} of ${total} skill checks answered correctly</span></div>`;
  }

  function topics() {
    const stills = {classification: 'home-classification-monarch', evolution: 'home-evolution-finch'};
    return `<div class="topic-grid">${domains.map(domain => `<a class="topic-card" data-topic="${domain.id}" href="#topic/${domain.id}">
      <img alt="" src="${asset(stills[domain.id] ?? 'home-'+domain.id,'webp')}" width="960" height="540" loading="eager">
      <div class="topic-copy"><h3>${esc(domain.name)}</h3><p>${esc(domain.summary)}</p>
      <div class="topic-footer"><span>${byDomain(domain).length} skills</span><span class="topic-arrow" aria-hidden="true">↗</span></div></div></a>`).join('')}</div>`;
  }

  function investigationCards() {
    return `<div class="investigation-grid">${investigations.map(lab => {
      const record = anchorProgress(lab);
      return `<article class="investigation-card" id="lab-path-${lab.topic}" data-investigation="${lab.slug}">
      <a class="investigation-poster" href="${record.url}" aria-label="Open ${lab.name}">
      <img src="${lab.preview}.webp?v=continuity1" alt="" width="1280" height="720" loading="eager" fetchpriority="high"></a>
      <div class="investigation-copy"><p class="eyebrow">${esc(domains.find(domain=>domain.id === lab.topic).name)}</p><h3>${lab.name}</h3><p>${lab.question}</p>
      ${progressLink(record)}
      <details><summary>See the lab chapters</summary>${chapterLinks(lab.topic)}</details></div>
      </article>`;
    }).join('')}</div>`;
  }

  function chapterLinks(topic) {
    return `<ul class="path-chapters">${mainChapters(topic).map(item=>{
      const record=chapterProgress(topic,item);
      return `<li><a href="${record.url}">${esc(record.name)}</a>${record.status !== 'new' ? ` <span class="quiet">· ${progressLabels[record.status]}</span>` : ''}</li>`;
    }).join('')}</ul>`;
  }

  const progressLabels = {new:'Not started',active:'In progress',review:'Revisit recommended',practiced:'Practiced',done:'Completed'};
  const legacySteps = {start:'Continue in the original lab.',teach:'Finish the investigation lesson.',bench:'Run the experiment and record your results.',
    write:'Use your notebook and a source to write an explanation.',checkpoint:'Answer the two-part EOC checkpoint.',check:'Your EOC checkpoint is complete. Submit the independent check to finish this lab.',complete:'Independent check submitted.'};
  const missionSteps = {prediction:'Make a prediction.',guided:'Finish the guided clues.',trial:'Run the virtual lab and record your data.',
    cite:'Choose the source sentence that supports your result.',write:'Write and check your explanation.',exam:'Answer the two-part EOC checkpoint.',transfer:'Submit the independent check.'};
  const chapterSteps = {bench:'Run the setups and record the results.',checkpoint:'Answer the two-part EOC checkpoint.',transfer:'Try the independent case.',revisit:'Review the evidence.',followup:'Try the fresh follow-up question.'};

  function anchorProgress(lab) {
    const legacy = legacyId[lab.topic];
    if (legacy) {
      const saved=tracker.legacy()[legacy];
      const assessed = saved?.stage === 'complete';
      const checkpointDone = assessed || saved?.stage === 'check';
      const completed = checkpointDone || saved?.stage === 'checkpoint';
      const review = assessed && saved.result === 'revisit';
      const url = saved && !saved.firstParty ? tracker.archive+'/'+lab.slug+'.html' : lab.url;
      return {name:lab.name,topic:lab.topic,url:url+(review ? '?review=practice' : ''),updatedAt:saved?.updatedAt ?? 0,
        completed,checkpointDone,assessed,
        status:review ? 'review' : assessed ? 'done' : completed || (saved && saved.stage !== 'start') ? 'active' : 'new',
        result:saved?.result === 'first-correct' ? 'First try: correct' : review ? 'First try: missed one or more questions' : assessed ? 'First try: result unavailable' : '',
        detail:review ? 'Revisit a skill from your independent check.' : legacySteps[saved?.stage] ?? 'Watch the opening film.'};
    }
    const saved=tracker.read(`biology-eoc-investigation/${lab.topic}/1`);
    const assessed=Number.isInteger(saved?.independent);
    const practicing=saved?.page === 'revisit';
    const missed=assessed && saved.independent !== window.EOC_LABS[lab.topic].transfer.answer;
    const practiced=saved?.revisitAttempts?.some(attempt=>attempt.correct);
    const checkpointDone=assessed || saved?.examDone || saved?.examConfirmed === 'evidence';
    const review=missed && !practicing && !practiced;
    const mission = {name:lab.name,topic:lab.topic,url:lab.url+(review ? '&review=practice' : ''),updatedAt:saved?.updatedAt ?? 0,
      completed:checkpointDone || saved?.page === 'exam' || saved?.stage === 'checkpoint',checkpointDone,assessed,
      status:practicing ? 'active' : review ? 'review' : missed && practiced ? 'practiced' : assessed ? 'done' : saved && (saved.page !== 'opening' || saved.runs?.length || saved.record) ? 'active' : 'new',
      result:assessed ? attemptLabel(missed,practiced) : '',
      detail:review || practicing ? saved?.revisitAttempts?.length >= 2 ? 'Review the clue and your practice explanations.' : 'Revisit the clue and try a fresh example.' : assessed ? 'Independent check submitted.' : checkpointDone ? 'Checkpoint finished. Continue to the independent check.' :
        saved?.page === 'exam' && saved.examPart === 'claim' && saved.examConfirmed === 'claim' ? 'Claim accepted. Continue to the evidence question.' :
        saved?.page === 'exam' && saved.examPart === 'evidence' ? 'Choose the evidence in Part B of the checkpoint.' : missionSteps[saved?.page] ?? 'Watch the opening film.'};
    if (lab.topic !== 'classification') return mission;

    const wingprint = paths.classification.find(item=>item.id === 'wingprint');
    if (!wingprint) return mission;
    const chapter = chapterProgress('classification',wingprint);
    const useChapter = chapter.status !== 'new' && (mission.status === 'new' || chapter.updatedAt >= mission.updatedAt);
    const [current, other] = useChapter ? [chapter, mission] : [mission, chapter];
    // Both Wingprint routes share one tracker row. Resume follows the latest attempt; milestones accrue across both.
    return {...current,
      completed:current.completed || other.completed,
      checkpointDone:current.checkpointDone || other.checkpointDone,
      assessed:current.assessed || other.assessed,
      result:current.result || (other.result ? `Earlier attempt · ${other.result}` : '')};
  }

  function chapterProgress(topic,item) {
    const saved=tracker.read(`biology-eoc-chapter/${topic}/${item.id}/1`);
    const assessed=Number.isInteger(saved?.firstAnswer);
    const practicing=['revisit','followup'].includes(saved?.stage);
    const missed=assessed && saved.firstAnswer !== item.transfer.answer;
    const practiced=saved?.practiceAttempts?.some(attempt=>attempt.correct);
    const checkpointDone=assessed || saved?.stage === 'transfer' || saved?.checkpointConfirmed === 'evidence';
    const review=missed && !practicing && !practiced;
    return {name:item.title,topic,url:chapterHref(topic,item.id)+(review ? '&review=evidence' : ''),updatedAt:saved?.updatedAt ?? 0,
      completed:checkpointDone || saved?.page === 'exam' || saved?.stage === 'checkpoint',checkpointDone,assessed,
      status:practicing ? 'active' : review ? 'review' : missed && practiced ? 'practiced' : assessed ? 'done' : saved && (saved.stage !== 'film' || saved.runs?.length) ? 'active' : 'new',
      result:assessed ? attemptLabel(missed,practiced) : '',
      detail:practicing ? chapterSteps[saved.stage] : review ? saved?.practiceAttempts?.length >= 2 ? 'Review the evidence and your practice explanations.' : 'Return to the evidence and practice the same skill.' : assessed ? 'Independent case submitted.' : checkpointDone ? 'Checkpoint finished. Continue to the independent check.' :
        saved?.stage === 'checkpoint' && saved.part === 'claim' && saved.checkpointConfirmed === 'claim' ? 'Claim accepted. Continue to the evidence question.' :
        saved?.stage === 'checkpoint' && saved.part === 'evidence' ? 'Choose the evidence in Part B of the checkpoint.' : chapterSteps[saved?.stage] ?? 'Watch the case film.'};
  }

  function attemptLabel(missed,practiced) {
    return missed ? (practiced ? 'First try: missed · correct in practice' : 'First try: missed') : 'First try: correct';
  }

  function progressLink(record,primary = true) {
    const verb={new:'Start',active:'Resume',review:'Revisit',practiced:'Open',done:'Open'}[record.status];
    return `<a class="${primary ? 'btn' : 'progress-link'}" href="${record.url}">${verb} ${esc(record.name)}</a>`;
  }

  function labGroups() {
    return pathOrder.map(topic=>{
      const domain=domains.find(domain=>domain.id===topic);
      const anchor=anchorProgress(investigations.find(lab=>lab.topic===topic));
      return {topic,name:domain.name,activities:[anchor,...mainChapters(topic).map(item=>chapterProgress(topic,item))]};
    });
  }

  function nextActivity(groups) {
    const all=groups.flatMap(group=>group.activities);
    const recent=(a,b)=>b.updatedAt-a.updatedAt;
    const latest=all.filter(item=>item.status !== 'new').sort(recent)[0];
    if (latest?.status === 'active' || latest?.status === 'review') return latest;
    const inPath=groups.find(group=>group.topic===latest?.topic)?.activities.find(item=>item.status === 'new');
    return inPath ?? all.filter(item=>item.status === 'active').sort(recent)[0] ??
      all.find(item=>item.status === 'new') ?? all.find(item=>item.status === 'review');
  }

  function finalInProgress() {
    return !state.reports.short && finalItems.some(item=>Object.hasOwn(state.answers.short,item.id));
  }

  function myProgress() {
    const groups=labGroups();
    const all=groups.flatMap(group=>group.activities);
    const completed=item=>item.completed;
    const totalDone=all.filter(completed).length;
    const checkpoints=all.filter(item=>item.checkpointDone).length;
    const independent=all.filter(item=>item.assessed).length;
    const started=all.filter(item=>item.status !== 'new').length;
    const needsReview=all.filter(item=>item.status === 'review').length;
    const next=nextActivity(groups);
    const finalAnswers=state.reports.short;
    const answered=finalItems.filter(item=>Object.hasOwn(state.answers.short,item.id)).length;
    const finalScore=finalAnswers ? finalItems.filter(item=>finalAnswers[item.id]===item.key).length : null;
    return wrap(`${title('My progress','Biology EOC lab review')}<p>Saved in this browser. You can print this page or save it as a PDF to share with your teacher.</p>
      <section class="tracker-next"><h2>What to do next</h2>${finalInProgress()
        ? `<p>Pick up at the first unanswered question.</p>${link('Continue the quick exit check','short',true)}` : next
        ? `<p>${esc(next.detail)}</p>${progressLink(next)}`
        : `<p>You’ve completed the lab paths. Use an independent practice form to find skills to review.</p>${practiceLink()}`}</section>
      <div class="bar"><progress value="${totalDone}" max="${all.length}" aria-label="Guided lab activities finished"></progress>
      <strong>${totalDone} of ${all.length} guided lab activities finished</strong>${needsReview ? `<span>· ${needsReview} to revisit</span>` : ''}</div>
      <p class="quiet"><strong>${checkpoints} of ${all.length} lab checkpoints finished.</strong> <strong>${independent} independent checks submitted.</strong> ${started} activities started. Guided work counts when you reach the checkpoint.</p>
      <div class="tracker-groups">${groups.map(group=>`<section class="panel tracker-group"><h2>${esc(group.name)}</h2>
      <p class="quiet">${group.activities.filter(completed).length} of ${group.activities.length} guided activities finished${group.activities.some(item=>item.status === 'active') ? ' · in progress '+group.activities.filter(item=>item.status === 'active').length : ''}</p>
      <ul class="tracker-list">${group.activities.map(item=>`<li><div>${progressLink(item,false)}<span class="tracker-detail">${esc(item.detail)}</span>${item.result ? `<span class="tracker-detail">${esc(item.result)}</span>` : ''}</div>
      <span class="tracker-status" data-status="${item.status}">${progressLabels[item.status]}</span></li>`).join('')}</ul></section>`).join('')}</div>
      <section class="panel"><h2>EOC practice tests</h2><p>Form A and Form B each have 38 independent questions and 46 possible points.</p>
      <ul>${['A','B'].map(form=>{const report=window.EOCPractice.read(form)?.result;
        return `<li><a href="practice-test.html?form=${form}">Form ${form}</a> · ${report ? `${report.score} of 46 points` : 'Open or resume'}</li>`;}).join('')}</ul>
      ${window.EOCPractice.read('A')?.result ? '<p><a class="secondary" href="practice-review.html">Review before Form B</a></p>' : ''}</section>
      <section class="panel"><h2>Quick exit check</h2><p>${finalScore !== null ? `${finalScore} of 10 correct on your first submission.` : answered ? `${answered} of 10 questions answered. Submit the check to see your result.` : 'Take this 10-question check when you’re ready to work independently.'}</p>
      ${state.priorFinal ? `<p class="quiet">Earlier final check: ${state.priorFinal.submitted ? state.priorFinal.correct+' of 10 correct' : state.priorFinal.answered+' of 10 answered'}. Your earlier result is saved.</p>` : ''}
      <div class="actions">${link(finalScore !== null ? 'See results' : answered ? 'Resume quick exit check' : 'Open quick exit check','short')}
      ${button('Print or save as PDF','print-progress')}</div></section>
      <details class="panel"><summary>Bring over progress from the earlier lab link</summary>
      <p>If you used an older direct link for Pea Pod Mystery or Marsh Rescue, restore its saved milestones from this browser. In-progress work stays available through its original lab link.</p>
      <a href="${tracker.archive}/progress-bridge.html?restore=1">Restore earlier lab progress</a></details>`,false);
  }

  function skillProgress() {
    return wrap(`${title('Extra skill-check progress')}${progress()}<div class="actions">${link('My lab progress','results')}${link('Full question bank','mixed')}</div>
      <div class="skill-grid">${domains.map(item=>`<section class="panel"><h3><a href="#topic/${item.id}">${esc(item.name)}</a></h3>${progress(item)}</section>`).join('')}</div>`);
  }

  function landing() {
    const next = nextActivity(labGroups());
    return `<section class="hero" aria-labelledby="landing-title"><div class="hero-inner">
      <div class="hero-copy"><p class="eyebrow">Georgia Milestones review</p>
      <h1 id="landing-title">Biology EOC <span>Field Guide</span></h1>
      <p>Run a virtual investigation. Use your results to answer the kinds of questions you’ll see on the Georgia Biology EOC.</p>
      <div class="actions">${finalInProgress() ? link('Continue the quick exit check','short',true) : next ? progressLink(next) : practiceLink()}${link('My progress','results')}</div></div>
      <a class="hero-shot" href="#investigations"><img src="${asset('home-redfish','webp')}" width="1920" height="1080" fetchpriority="high" alt="A redfish tail breaks the surface of a tidal marsh">
      <span>Explore all lab paths</span></a></div></section>
      <section class="wrap home-investigations" aria-labelledby="landing-investigations">
      <h2 id="landing-investigations" tabindex="-1">Choose a lab path</h2>
      <p>Start a lab to watch the case film, collect evidence, and answer EOC-style questions. Each path has follow-up chapters on related skills.</p>
      ${investigationCards()}</section>
      <section class="wrap home-topics" aria-labelledby="landing-topics">
      <h2 id="landing-topics">After your labs</h2><p>Take Form A, use its results to review missed skills, then try new questions on Form B.</p>
      <div class="actions">${practiceLink()}${link('Take the 10-question exit check','short')}${link('See the five-session plan','plan')}${link('Find extra practice','practice')}</div></section>`;
  }

  function plan() {
    return wrap(`${title('Five-session lab review')}<p>Assign one path per session. Start with the investigation, use the follow-up chapters to address the skills your class needs, and finish with the independent EOC practice forms.</p>
      ${pathOrder.map((topic,index) => {
        const lab = investigations.find(item=>item.topic===topic);
        const domain = domains.find(item=>item.id===topic);
        return `<article class="panel"><h2>Session ${index+1} · ${esc(domain.name)}</h2><p>${esc(lab.question)}</p>
          ${progressLink(anchorProgress(lab))}${chapterLinks(topic)}</article>`;
      }).join('')}
      <div class="actions">${practiceLink()}${link('Take the 10-question exit check','short')}${link('Open extra practice','practice')}</div>`);
  }

  function extraPractice() {
    return wrap(`${title('Extra practice')}<p>Choose a skill to revisit or assign a practice set.</p>
      <div class="actions">${link('Browse the 24-question bank','mixed',true)}${link('Take the 10-question exit check','short')}${link('Try the optional check-in','checkin')}${link('Try a simulator','simulations')}${link('See skill-check progress','skill-results')}</div>
      <h2>Skill lessons by topic</h2>${topics()}
      <h2>Lab evidence practice</h2><p><a href="${chapterHref('classification','wingprint')}">Revisit the Wingprint specimen scans</a></p>`,false);
  }

  function chapter(domain) {
    const lab = investigations.find(item => item.topic === domain.id);
    return wrap(`<p class="breadcrumbs"><a href="#topics">All topics</a></p>${title(domain.name,domain.standards.join(' · '))}<p>${esc(domain.summary)}</p>
      ${lab ? `<div class="actions"><a class="btn" href="${lab.url}">Start ${lab.name} virtual lab</a></div>${chapterLinks(domain.id)}` : ''}
      <section class="panel lesson-film"><h2>Topic overview</h2>${video(domain.id,domain.name)}<details><summary>Read the overview</summary><p>${esc(domain.narration)}</p></details></section>${progress(domain)}
      <h2>Choose a skill</h2><ul class="list">${byDomain(domain).map(lesson=> `<li><a href="#lesson/${lesson.id}">${esc(lesson.title)}</a> <span class="quiet">${lesson.id}${state.independent[lesson.id]?.correct ? ' · Checked' : ''}</span></li>`).join('')}</ul>`);
  }

  function video(name, label, gated = false) {
    return `<video ${gated ? 'data-gated-film' : ''} data-clip="${name}" controls playsinline preload="metadata" aria-label="${esc(label)}" poster="${asset(name,'webp')}?v=continuity1"><source src="${asset(name,'mp4')}?v=story1" type="video/mp4"></video>`;
  }

  function model(model) {
    return `<div class="table-scroll"><table><caption>${esc(model.caption)}</caption><thead><tr>${model.headers.map(label=> `<th scope="col">${esc(label)}</th>`).join('')}</tr></thead>
      <tbody>${model.rows.map(row=> `<tr>${row.map((value,i)=>i===0 ? `<th scope="row">${esc(value)}</th>` : `<td>${esc(value)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  const labs = {
    transport:{name:'Cell transport',skill:'SB1d',parameter:'Salt concentration',
      setup:'Start with a 4.00 g plant tissue sample. Keep time and sample size fixed and compare solutions.',
      options:[['fresh','0% salt'],['medium','1% salt'],['strong','3% salt']],
      headers:['Solution','Initial mass','Final mass','Change'],
      calculate:(choice,_rep,label) => [label,'4.00 g',...({fresh:['4.40 g','+0.40 g'],medium:['4.00 g','0.00 g'],strong:['3.60 g','−0.40 g']})[choice]],
      follow:'Which sample shows net water entry? Explain why a change in mass can serve as evidence about water movement.'},
    cross:{name:'Pea test cross',skill:'SB3b',parameter:'Tester genotype',
      setup:'The same mystery yellow line is used every time. Select a tester and compare illustrative trays of 16 offspring.',
      options:[['YY','Yellow tester (YY)'],['yy','Green tester (yy)']],headers:['Tester','Yellow','Green','Total'],
      calculate:(choice,rep,label) => {const green=choice==='yy' ? [6,10,8,7,9][rep%5] : 0;return [label,String(16-green),String(green),'16'];},
      follow:'Which tester can reveal a hidden y allele? Explain where both alleles in a green offspring came from. In a real cross, one small all-yellow tray alone may leave the parent’s genotype uncertain.'},
    population:{name:'Population limits',skill:'SB5a',parameter:'Food supply',
      setup:'Start with 20 grazing animals. In this simplified model, food is the only condition that changes between runs.',
      options:[['limited','Lower food supply'],['plentiful','Higher food supply']],headers:['Condition','Start','Round 2','Round 6','Round 10'],
      calculate:(choice,_rep,label) => [label,'20',...({limited:['33','54','58'],plentiful:['39','98','135']})[choice]],
      follow:'Compare the trajectories. What might explain why one population levels off sooner? What would you measure in a real ecosystem to test that idea?'},
  };

  function labPage(key) {
    if (!Object.hasOwn(labs,key ?? '')) return wrap(`${title('Simulators')}<p>Choose one condition to change, compare your results, and explain what the evidence supports.</p>
      <div class="skill-grid">${Object.entries(labs).map(([slug,item])=>`<section class="panel"><h2>${item.name}</h2><p>${item.setup}</p>${link('Open '+item.name,'simulation/'+slug)}</section>`).join('')}</div>`);
    const lab = labs[key];
    const rows = state.labRuns[key] ?? [];
    return wrap(`<p class="breadcrumbs"><a href="#simulations">All simulators</a></p>${title(lab.name,lab.skill)}<p>${lab.setup}</p>
      <section class="panel"><form data-form="simulation"><fieldset><legend>${lab.parameter}</legend><div class="options">
      ${lab.options.map(([value,label])=>`<label><input type="radio" name="condition" value="${value}" required><span>${label}</span></label>`).join('')}</div></fieldset><button class="btn">Run the simulation</button></form></section>
      ${rows.length ? `<section id="lab-result" class="panel" tabindex="-1"><h2>Results</h2>${model({caption:'Simulated data for comparison',headers:lab.headers,rows})}<p>${lab.follow}</p></section>` : ''}
      ${link('Review '+esc(byId[lab.skill].title),'lesson/'+lab.skill)}`);
  }

  function choices(question, selected, sequence = question.options.map((_,i)=>i)) {
    return `<fieldset><legend>${esc(question.prompt)}</legend><div class="options">${sequence.map(index=>`<label><input required type="radio" name="answer" value="${index}"${index === selected ? ' checked' : ''}><span>${esc(question.options[index])}</span></label>`).join('')}</div></fieldset>`;
  }

  function feedback(text) {
    return `<aside class="feedback" role="status" tabindex="-1"><p>${esc(text)}</p></aside>`;
  }

  function lessonPage(lesson) {
    const domain = domainOf(lesson.id);
    const lessonSet = byDomain(domain);
    const next = lessonSet[lessonSet.indexOf(lesson)+1];
    const guided = state.guided[lesson.id];
    const independent = state.independent[lesson.id];
    const simulator = Object.entries(labs).find(([,item])=>item.skill===lesson.id);
    return wrap(`<p class="breadcrumbs"><a href="#topic/${domain.id}">${esc(domain.name)}</a></p>${title(lesson.title,lesson.id)}<p>${esc(lesson.goal)}</p>
      <section class="panel lesson-film">${video(lesson.id,lesson.title,true)}
      ${!state.seen[lesson.id] ? button('Play lesson','play-film',true) : ''}
      <p class="error" data-media-error hidden>The clip could not load. Read the explanation to continue.</p>
      <details><summary>Read the explanation</summary><p>${esc(lesson.hook)}</p>${lesson.explain.map(text=>`<p>${esc(text)}</p>`).join('')}${model(lesson.model)}
      ${state.seen[lesson.id] ? '' : button('Continue to practice','finish-film',true)}</details></section>
      <section class="panel" id="lesson-questions" ${state.seen[lesson.id] ? '' : 'hidden'}><h2 tabindex="-1">Try it with guidance</h2>
      ${lesson.explain.slice(1).map(text=>`<p>${esc(text)}</p>`).join('')}${model(lesson.model)}
      ${guided?.correct ? feedback(lesson.guided.why) : `<form data-form="guided">${choices(lesson.guided,guided?.answer)}<button class="btn">Check my thinking</button></form>${guided ? feedback(guided.attempts > 1 ? lesson.guided.why : lesson.guided.hint)+(window.BiologyBlackboard?.markup(lesson.id,{clue:lesson.guided.hint,open:guided.attempts>=2}) ?? '') : ''}`}</section>
      ${guided?.correct ? `<section class="panel"><h2>Try a fresh case</h2>${independent ? `${feedback((independent.correct ? 'Correct. ' : 'Revisit this skill. ') + lesson.independent.why)}${!independent.correct ? window.BiologyBlackboard?.markup(lesson.id,{clue:lesson.independent.why}) ?? '' : ''}
      ${independent.correct ? '' : `<p>Correct answer: ${esc(lesson.independent.options[lesson.independent.key])}</p>`}
      <div class="actions">${next ? link('Next skill',`lesson/${next.id}`,true) : link('Back to topic',`topic/${domain.id}`,true)}${!independent.correct ? link('Try a fresh set','mixed') : ''}</div>` : `<form data-form="independent">${choices(lesson.independent)}<button class="btn">Check my answer</button></form>`}</section>` : ''}
      ${simulator ? link('Try the '+esc(simulator[1].name)+' simulator','simulation/'+simulator[0]) : ''}`);
  }

  function questionsFor(kind) {
    return kind === 'checkin' ? diagnostic : kind === 'short' ? finalItems : mixed;
  }

  function labForSkill(skill) {
    const domain = domainOf(skill);
    const primary = investigations.find(lab=>lab.topic === domain.id);
    const anchorSkills = ['SB1d','SB3b','SB4b','SB5a','SB5c'];
    const followUp = mainChapters(domain.id).find(item=>item.standards.includes(skill));
    if (followUp && !anchorSkills.includes(skill)) return {url:chapterHref(domain.id,followUp.id)+'&review=evidence',name:followUp.title};
    const record = anchorProgress(primary);
    const base = record.url.split('?review=')[0];
    return {...primary,url:base+(base.includes('?') ? '&' : '?')+'review=eoc'};
  }

  function quiz(kind, position) {
    const items = questionsFor(kind);
    if (state.reports[kind]) return quizReport(kind,items);
    const name = quizLabels[kind];
    const firstMissing = items.findIndex(item=>!Object.hasOwn(state.answers[kind],item.id));
    const requested = position === undefined ? (firstMissing === -1 ? items.length-1 : firstMissing) : Math.trunc(Number(position)) || 0;
    const index = Math.min(Math.max(0, requested), items.length-1);
    const item = items[index];
    const answered = Object.keys(state.answers[kind]).length;
    const instructions = {checkin:'Use this short sample to choose what to review first.',mixed:'One independent question for each review skill.',short:'Apply what you learned in the lab paths. Work independently.'};
    return wrap(`${title(name)}<p class="quiet">${instructions[kind]} Feedback appears after submission.</p>
      <div class="bar"><progress value="${answered}" max="${items.length}" aria-label="Answered questions"></progress>${answered} of ${items.length} answered</div>
      <section class="panel"><h2>Question ${index+1} of ${items.length}</h2><form data-form="quiz" data-kind="${kind}" data-index="${index}">
      ${choices(item,state.answers[kind][item.id],kind === 'short' ? window.EOCPractice.order(item.options.length,'quick-exit/2/'+item.id) : undefined)}<div class="actions">${index>0 ? link('Previous question',`${kind}/${index-1}`) : ''}
      <button class="btn">${index === items.length-1 ? 'Submit answers' : 'Save and continue'}</button></div></form></section>`);
  }

  function quizReport(kind, items) {
    const answers = state.reports[kind];
    const correct = items.filter(item=>answers[item.id]===item.key).length;
    const missed = [...new Map(items.filter(item=>answers[item.id]!==item.key).map(item=>{const lab=labForSkill(item.skill);return [lab.url,lab.name];}))];
    return wrap(`${title(quizLabels[kind]+' results')}
      <p class="status">${correct} of ${items.length} correct on this set</p>
      ${missed.length ? `<section class="panel"><h2>Return to the evidence</h2><div class="actions">${missed.map(([url,name])=>`<a class="secondary" href="${url}">${esc(name)}</a>`).join('')}</div></section>` : '<p>Try another lab chapter to keep the skills fresh.</p>'}
      <section class="panel"><h2>Review your answers</h2>${items.map(item=>{
        const lab=labForSkill(item.skill);
        return `<div class="report-item"><h3>${esc(item.prompt)}</h3><p><b>${answers[item.id]===item.key ? 'Correct' : 'Revisit'}</b> · ${esc(item.options[answers[item.id]])}</p>${answers[item.id]===item.key ? '' : `<p><b>Correct answer</b> · ${esc(item.options[item.key])}</p>`}<p>${esc(item.why)}</p>${answers[item.id]!==item.key ? window.BiologyBlackboard?.markup(item.skill,{clue:item.why}) ?? '' : ''}<a href="${lab.url}">Revisit ${esc(lab.name)}</a></div>`;
      }).join('')}</section><div class="actions">${link('Back to my progress','results',true)}${link('All lab paths','investigations')}</div>`);
  }

  function sourcePage() {
    const sources = [...new Map(lessons.map(lesson=>[lesson.source.url, lesson.source.label])).entries()];
    return wrap(`${title('Sources and accessibility')}<p>This independent review is aligned to Georgia Biology standards. The example questions and worked examples are original review material.</p><h2>Reference documents</h2><ul>${sources.map(([url,label])=>`<li><a href="${esc(url)}">${esc(label)}</a></li>`).join('')}</ul>
      <h2>Selected film and image credits</h2><ul>
      <li>Classification footage and still from <a href="https://commons.wikimedia.org/wiki/File:Monarch_(Danaus_plexippus).webm">Monarch (Danaus plexippus)</a> by the U.S. Fish and Wildlife Service, National Conservation Training Center. Public domain.</li>
      <li>Classification footage also includes <a href="https://commons.wikimedia.org/wiki/File:Bumblebee_on_flowers.webm">Bumblebee on flowers</a> by Роман Рябенко and <a href="https://commons.wikimedia.org/wiki/File:Video-_Euglena.webm">Euglena microscopy</a> by the Berkshire Community College Bioscience Image Library, both CC0 1.0.</li>
      <li>Evolution still extracted from <a href="https://commons.wikimedia.org/wiki/File:American_goldfinch.webm">American goldfinch</a> by Dennis.insect.filmer, licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. The extracted still is available under the same license.</li>
      <li><a href="https://commons.wikimedia.org/wiki/File:Video-_cytoplasmic_streaming_in_Egeria_densa.webm">Live Egeria microscopy</a> by the Berkshire Community College Bioscience Image Library, CC0 1.0.</li>
      <li>Edited <a href="https://commons.wikimedia.org/wiki/File:Chromosome-Dynamics-Visualized-with-an-Anti-Centromeric-Histone-H3-Antibody-in-Allium-pone.0051315.s007.ogv">onion-root microscopy reconstruction</a> by Nagaki, Yamamoto, Yamaji, Mukai and Murata (2012), PLOS ONE, <a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a>.</li>
      <li>Edited photograph of a <a href="https://collections.museumsvictoria.com.au/specimens/1558834">Tiktaalik reconstruction</a> by Tom Davies, photographed by Jon Augier, Museums Victoria, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</li>
      </ul><h2>Access the lessons</h2><p>Every teaching video has captions and an equivalent reading path. The printable workbook includes the same key ideas and questions. The digital review stores progress on this device and does not collect names or require sign-in.</p>`);
  }

  function current() {
    const [screen, key] = location.hash.slice(1).split('/');
    return {screen:screen || 'home',key};
  }

  function render(focus = false) {
    const {screen,key} = current();
    const domain = domains.find(item=>item.id===key);
    const routes = {home:landing, investigations:landing, topics:()=>wrap(`${title('Choose a topic')}${topics()}`,false), plan, practice:extraPractice,
      topic:()=>domain ? chapter(domain) : landing(), lesson:()=>byId[key] ? lessonPage(byId[key]) : landing(),
      checkin:()=>quiz('checkin',key),mixed:()=>quiz('mixed',key),short:()=>quiz('short',key), sources:sourcePage, simulations:()=>labPage(), simulation:()=>labPage(key),
      results:myProgress,'skill-results':skillProgress };
    if (screen === 'content') return;
    renderedHash = location.hash;
    window.StudentSupport.pauseAll(main);
    main.innerHTML = (Object.hasOwn(routes,screen) ? routes[screen] : landing)();
    for (const player of main.querySelectorAll('video[data-clip]')) {
      if (!captions[player.dataset.clip] || typeof VTTCue !== 'function') continue;
      const track = player.addTextTrack('captions','English','en');
      captions[player.dataset.clip].forEach(([start,end,text])=>{
        const cue = new VTTCue(start,end,text);
        cue.snapToLines = false;
        cue.line = 82;
        track.addCue(cue);
      });
      track.mode = 'showing';
    }
    if (screen === 'investigations') {
      const heading = document.getElementById('landing-investigations');
      if (focus) heading.focus({preventScroll:true});
      heading.scrollIntoView();
    } else if (focus) {
      main.focus({preventScroll:true});
      scrollTo(0,0);
    }
  }

  main.addEventListener('click',event=>{
    if (event.target.closest('[data-action="print-progress"]')) window.print();
  });
  window.addEventListener('legacy-progress',()=>{
    if (['home','investigations','results'].includes(current().screen)) render();
  });
  tracker.connect();
  window.addEventListener('pageshow',event=>{
    if (event.persisted && ['home','investigations','results'].includes(current().screen)) render();
  });

  function finishLessonFilm() {
    const {key} = current();
    if (!byId[key] || state.seen[key]) return;
    state.seen[key] = true;
    save();
    const questions = document.getElementById('lesson-questions');
    questions.hidden = false;
    main.querySelector('[data-action="finish-film"]')?.remove();
    if (!document.fullscreenElement) questions.querySelector('h2').focus();
  }

  main.addEventListener('ended', event => {if (event.target.matches('[data-gated-film]')) finishLessonFilm();},true);
  main.addEventListener('waiting', event => {
    const player = event.target;
    if (player.matches('[data-gated-film]') && window.StudentSupport.narrationFinished(player)) finishLessonFilm();
  },true);
  main.addEventListener('error', event => {
    if (event.target.closest('[data-gated-film]')) main.querySelector('[data-media-error]').hidden = false;
  },true);
  main.addEventListener('click', event => {
    const lessonLink = event.target.closest('a[href^="#lesson/"]');
    if (lessonLink && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey) {
      event.preventDefault();
      location.hash = lessonLink.hash;
      render(true);
      const play = main.querySelector('[data-action="play-film"]');
      if (play && !state.preferReading) main.querySelector('video').play().then(()=>{play.hidden=true;}).catch(()=>{});
      return;
    }
    const play = event.target.closest('[data-action="play-film"]');
    if (play) {
      state.preferReading=false;
      save();
      main.querySelector('video').play().then(()=>{play.hidden=true;}).catch(()=>{});
      return;
    }
    if (!event.target.closest('[data-action="finish-film"]')) return;
    state.preferReading=true;
    main.querySelector('video')?.pause();
    finishLessonFilm();
  });

  main.addEventListener('change', event => {
    const form = event.target.closest('form[data-form="quiz"]');
    if (!form || event.target.name !== 'answer') return;
    const {kind,index}=form.dataset;
    const item=questionsFor(kind)[Number(index)];
    state.answers[kind][item.id]=Number(event.target.value);
    save();
  });

  main.addEventListener('submit', event => {
    const form = event.target;
    const mode = form.dataset.form;
    if (!mode) return;
    event.preventDefault();
    const data = new FormData(form);
    const choice = Number(data.get('answer'));
    if (mode === 'simulation') {
      const {key} = current();
      const lab = labs[key];
      const condition = data.get('condition');
      const option = lab?.options.find(([value])=>value===condition);
      if (!option) return;
      const rows = state.labRuns[key] ?? [];
      state.labRuns[key] = [...rows.slice(-7),lab.calculate(condition,rows.filter(row=>row[0]===option[1]).length,option[1])];
      save();render();main.querySelector('#lab-result')?.focus();return;
    }
    if (mode === 'quiz') {
      const {kind,index} = form.dataset;
      const items = questionsFor(kind);
      const item = items[Number(index)];
      state.answers[kind][item.id] = choice;
      const firstMissing = items.findIndex(entry=>!Object.hasOwn(state.answers[kind],entry.id));
      if (Number(index) < items.length-1) {save();location.hash=`${kind}/${Number(index)+1}`;return;}
      if (firstMissing !== -1) {save();location.hash=`${kind}/${firstMissing}`;return;}
      state.reports[kind] = {...state.answers[kind]};
      save();render(true);return;
    }
    const {key} = current();
    if (!byId[key] || !state.seen[key] || (mode === 'independent' && (!state.guided[key]?.correct || state.independent[key]))) return;
    const attempt = state[mode][key];
    state[mode][key] = {answer:choice,correct:choice===byId[key][mode].key,attempts:(attempt?.attempts ?? 0)+1};
    save();render();
    const active = main.querySelectorAll('.feedback');
    active[active.length-1]?.focus();
  });

  document.querySelector('.skip').addEventListener('click', event=>{event.preventDefault();main.focus();});
  window.addEventListener('hashchange',()=>{if (renderedHash!==location.hash) render(true);});
  save();render();
})();
