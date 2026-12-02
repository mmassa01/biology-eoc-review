(() => {
  'use strict';
  const main = document.getElementById('practice-content');
  const storage = document.getElementById('practice-storage');
  const {blueprint,key,points,order,itemsFor,complete,grade,missedSkills,read} = window.EOCPractice;
  const bank = window.EOC_PRACTICE_BANK;
  const betweenCases = window.EOC_BETWEEN.cases;
  const reviewPath = 'practice-review.html';
  const skillLink = skill => Object.hasOwn(betweenCases,skill) ? reviewPath+'?skill='+skill : './#lesson/'+skill;
  const formNames = ['A','B'];
  const items = Object.fromEntries(formNames.map(form=>[form,itemsFor(bank,form)]));
  const empty = () => ({responses:{},result:null});
  const attempts = Object.fromEntries(formNames.map(form=>[form,read(form) ?? empty()]));
  const skills = new Map(window.FIELD_GUIDE.lessons.map(lesson=>[lesson.id,lesson.title]));
  const possible = blueprint.reduce((total,domain)=>total+domain.points,0);
  const esc = value => String(value ?? '').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const path = 'practice-test.html';
  const href = (form,step = '') => `${path}${form ? `?form=${form}${step ? '&step='+step : ''}` : ''}`;
  const nav = (label,form,step = '',className = 'secondary') =>
    `<a class="${className}" data-practice-route href="${href(form,step)}">${esc(label)}</a>`;

  function answered(form) {
    return items[form].filter(item=>complete(item,attempts[form].responses[item.id])).length;
  }

  function save(form) {
    try {
      localStorage.setItem(key(form),JSON.stringify(attempts[form]));
      storage.textContent = 'Practice saved in this browser.';
    } catch {
      storage.textContent = 'Practice is available while this tab stays open.';
    }
  }

  function go(form,step = '') {
    history.pushState(null,'',href(form,step));
    render(true);
  }

  function title(label,description) {
    return `<header class="practice-heading"><h1 tabindex="-1">${esc(label)}</h1><p>${esc(description)}</p></header>`;
  }

  function home() {
    const cards = formNames.map(form=>{
      const attempt = attempts[form];
      const total = items[form].length;
      const saved = answered(form);
      const label = attempt.result ? 'See Form '+form+' results' : saved ? 'Resume Form '+form : 'Start Form '+form;
      const description = form === 'A'
        ? 'Use this form to identify skills to revisit before the EOC.'
        : 'After reviewing, try a second form with different questions and evidence.';
      return `<section class="panel practice-card"><h2>Form ${form}</h2><p>${description}</p>
        <p class="practice-note">${attempt.result ? `${attempt.result.score} of ${possible} points · submitted` : saved ? `${saved} of ${total} questions answered` : `${total} questions · ${possible} points`}</p>
        ${nav(label,form,'',form === 'A' ? 'btn' : 'secondary')}</section>`;
    }).join('');
    return title('Biology EOC practice tests','Work independently. Use your results to choose what to review, then check your progress with a fresh form.')+
      `<div class="practice-forms">${cards}</div>`+
      (attempts.A.result ? `<div class="actions practice-actions"><a class="btn" href="${reviewPath}">Review before Form B</a></div>` : '')+
      `<section class="panel practice-information"><h2>Before you begin</h2><ul>
        <li>Answer every question, then submit the form to see explanations and skill links.</li>
        <li>Some questions have two parts or ask for two choices. Each correct response earns one point.</li>
        <li>Your progress stays in this browser. You can pause and return before submitting.</li>
      </ul><p class="quiet">Practice scores help you choose what to study. Georgia Milestones uses its own scoring scale.</p>
      <details><summary>See the point distribution</summary><ul>${blueprint.map(domain=>`<li>${domain.label} · ${domain.points} points</li>`).join('')}</ul>
      <p><a href="https://lor2.gadoe.org/gadoe/file/4feebd77-4a21-4788-a3ba-b6f50a71c876/1/GM_Biology_Blueprint.pdf">Georgia Biology EOC blueprint</a></p></details></section>`;
  }

  function stimulus(item) {
    if (!item.stimulus) return '';
    const {caption,headers,rows,chart,tree} = item.stimulus;
    const data = `<div class="practice-data table-scroll" tabindex="0" role="region" aria-label="${esc(caption)}">
      <table><caption>${esc(caption)}</caption><thead><tr>${headers.map(heading=>`<th scope="col">${esc(heading)}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(row=>`<tr>${row.map((cell,i)=>i===0 ? `<th scope="row">${esc(cell)}</th>` : `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    if (tree) {
      return `<figure class="practice-chart"><figcaption>${esc(caption)}</figcaption>
      <svg viewBox="0 0 460 205" role="img" aria-label="${esc(caption)}. Branch details are available in the table below.">
        <path d="M15 68H48 M48 29V107 M48 29H304 M48 107H113 M113 74V141 M113 74H304 M113 141H176 M176 119V164 M176 119H304 M176 164H304" fill="none" stroke="#316d5d" stroke-width="4"/>
        ${[29,74,119,164].map((y,i)=>`<text x="316" y="${y+6}" fill="#16352b" font-size="19">${esc(tree[i])}</text>`).join('')}
        <g fill="#316d5d"><circle cx="48" cy="68" r="5"/><circle cx="113" cy="107" r="5"/><circle cx="176" cy="141" r="5"/></g><g fill="#16352b" font-size="16"><text x="59" y="63">1</text><text x="124" y="102">2</text><text x="187" y="146">3</text></g>
      </svg></figure><details><summary>View branch points in a table</summary>${data}</details>`;
    }
    if (!chart) return data;
    const max = Math.max(...rows.flatMap(row=>row.slice(1).map(Number)));
    return `<figure class="practice-chart" aria-label="${esc(caption)}"><figcaption>${esc(caption)} · ${esc(headers[1])}</figcaption>
      <div class="practice-bars">${rows.map(([label,value])=>`<div class="practice-chart-row">
      <span>${esc(label)}</span><span class="track" aria-hidden="true"><span class="mark-value" style="--length:${100*Number(value)/max}%"></span></span>
      <b>${esc(value)}</b></div>`).join('')}</div></figure><details><summary>View data table</summary>${data}</details>`;
  }

  function fields(item,index,stored) {
    const part = item.parts[index];
    const indices = order(part.options.length,`biology-practice-choice-7/${item.id}/${index}`);
    const label = item.parts.length > 1 ? `Part ${index===0 ? 'A' : 'B'}. ` : '';
    const prompt = item.parts.length > 1 ? part.prompt.replace(/^Part [AB][.:]\s*/i,'') : part.prompt;
    if (item.type === 'dropdown') {
      return `<div class="practice-select"><label for="part-${index}">${label}${esc(prompt)}</label>
        <select id="part-${index}" name="part-${index}" data-part="${index}"><option value="">Choose one</option>
        ${indices.map(i=>`<option value="${i}"${stored.includes(i) ? ' selected' : ''}>${esc(part.options[i])}</option>`).join('')}</select></div>`;
    }
    const multiple = item.type === 'multi';
    return `<fieldset><legend>${label}${esc(prompt)}</legend>${multiple ? '<p class="quiet">Choose exactly two responses.</p>' : ''}
      <div class="practice-options">${indices.map(i=>`<label><input type="${multiple ? 'checkbox' : 'radio'}" name="part-${index}" data-part="${index}" value="${i}"${stored.includes(i) ? ' checked' : ''}>
      <span>${esc(part.options[i])}</span></label>`).join('')}</div></fieldset>`;
  }

  function counter(form) {
    return `<div class="bar practice-bar"><progress value="${answered(form)}" max="${items[form].length}" aria-label="Questions answered"></progress>
      <span data-complete-count>${answered(form)} of ${items[form].length} answered</span></div>`;
  }

  function question(form,index) {
    const item = items[form][index];
    const saved = attempts[form].responses[item.id] ?? [];
    return title(`Form ${form} · Question ${index+1} of ${items[form].length}`,'Work independently. Your answers save as you go.')+counter(form)+
      `<section class="panel practice-question"><p class="practice-note">${points(item)} ${points(item)===1 ? 'point' : 'points'}</p>
      ${stimulus(item)}<form data-question="${item.id}">
      ${item.parts.map((_,i)=>fields(item,i,saved[i] ?? [])).join('')}
      <p class="error practice-message" role="status" data-selection-message></p></form></section>
      <div class="actions practice-actions">
      ${index>0 ? nav('Previous question',form,index,'secondary') : nav('All forms','')}
      ${nav(index+1===items[form].length ? 'Review and submit' : 'Next question',form,index+1===items[form].length ? 'review' : index+2,'btn')}
      ${index+1<items[form].length ? nav('Review questions',form,'review') : ''}</div>`;
  }

  function review(form) {
    const attempt = attempts[form];
    const missing = items[form].flatMap((item,index)=>complete(item,attempt.responses[item.id]) ? [] : [index]);
    return title(`Review Form ${form}`,missing.length
      ? `Answer ${missing.length===1 ? 'the remaining question' : `the remaining ${missing.length} questions`} before submitting.`
      : 'Every question has an answer. Submit when you’re ready to see your score and explanations.')+counter(form)+
      `<section class="panel"><ol class="practice-review-grid">${items[form].map((item,index)=>
        `<li>${nav(`${index+1} · ${missing.includes(index) ? 'Unanswered' : 'Answered'}`,form,index+1)}</li>`).join('')}</ol></section>
      <div class="actions practice-actions">${missing.length ? nav('Go to first unanswered question',form,missing[0]+1,'btn')
        : `<button type="button" class="btn" data-submit="${form}">Submit Form ${form}</button>`}${nav('All forms','')}</div>`;
  }

  function answerReview(form,item,index,earned) {
    const response = attempts[form].responses[item.id] ?? [];
    const wrong = earned < points(item);
    const heading = `Question ${index+1} · ${earned} of ${points(item)} points · ${skills.get(item.skill) ?? item.skill}`;
    return `<details class="panel practice-review-item" ${wrong ? 'data-missed' : ''}><summary>${esc(heading)}</summary>${stimulus(item)}
      ${item.parts.map((part,i)=>{
        const answer = Array.isArray(part.key) ? part.key : [part.key];
        const chosen = response[i] ?? [];
        const label = item.parts.length>1 ? `Part ${i===0 ? 'A' : 'B'}. ` : '';
        const prompt = item.parts.length > 1 ? part.prompt.replace(/^Part [AB][.:]\s*/i,'') : part.prompt;
        return `<h3>${label}${esc(prompt)}</h3><p><strong>Your response</strong> ${esc(chosen.map(value=>part.options[value]).join(' / '))}</p>
          <p><strong>Correct response</strong> ${esc(answer.map(value=>part.options[value]).join(' / '))}</p><p>${esc(part.why)}</p>`;
      }).join('')}
      ${wrong ? window.BiologyBlackboard?.markup(item.skill,{clue:item.parts.map(part=>part.why).join(' ')}) ?? '' : ''}
      ${wrong ? `<p><a class="secondary" href="${skillLink(item.skill)}">Review ${esc(skills.get(item.skill) ?? item.skill)}</a></p>` : ''}</details>`;
  }

  function report(form) {
    const {result} = attempts[form];
    const missed = items[form].filter(item=>result.earned[item.id]<points(item));
    const topics = blueprint.map(domain=>{
      const earned = items[form].filter(item=>item.id.includes('-'+domain.id+'-')).reduce((sum,item)=>sum+result.earned[item.id],0);
      return `<tr><th scope="row">${domain.label}</th><td>${earned} of ${domain.points}</td></tr>`;
    }).join('');
    const links = [...new Set(missed.map(item=>item.skill))].map(skill=>
      `<li><a href="${skillLink(skill)}">${esc(skills.get(skill) ?? skill)}</a></li>`).join('');
    const earlierMisses = missedSkills(bank,'A',attempts.A.result);
    const repeated = [...new Set(missed.map(item=>item.skill))].filter(skill=>earlierMisses.includes(skill));
    const comparison = form === 'B' && attempts.A.result
      ? `<section class="panel"><h2>Skills missed on both forms</h2>${repeated.length
        ? `<ul>${repeated.map(skill=>`<li><a href="${skillLink(skill)}">${esc(skills.get(skill) ?? skill)}</a></li>`).join('')}</ul>`
        : '<p>Every skill you missed on Form A earned full credit on Form B.</p>'}</section>` : '';
    return title(`Form ${form} results`,`${result.score} of ${possible} points on your first submission.`)+
      `<div class="practice-forms report-summary"><section class="panel"><h2>Points by topic</h2>
      <table><thead><tr><th scope="col">Topic</th><th scope="col">Score</th></tr></thead><tbody>${topics}</tbody></table></section>
      <section class="panel"><h2>${missed.length ? 'Skills to review' : 'Next step'}</h2>
      ${links ? `<ul class="practice-skill-list">${links}</ul>` : '<p>All responses earned full credit on this form.</p>'}
      ${form==='A' ? `<p>Work through a fresh case before you retest.</p><div class="actions"><a class="btn" href="${reviewPath}">Review before Form B</a>
        ${nav(attempts.B.result ? 'See Form B results' : 'Open Form B','B')}</div>` : nav('All forms','')}
      </section></div>${comparison}<h2>Review your answers</h2><div class="practice-answer-review">${items[form].map((item,index)=>
        answerReview(form,item,index,result.earned[item.id])).join('')}</div><div class="actions practice-actions">${nav('All forms','')}<button type="button" class="secondary" data-print>Print results</button></div>`;
  }

  function current() {
    const query = new URLSearchParams(location.search);
    const form = query.get('form');
    return {form:formNames.includes(form) ? form : null,step:query.get('step')};
  }

  function render(focus = false) {
    const {form,step} = current();
    if (!form) main.innerHTML = home();
    else if (attempts[form].result) main.innerHTML = report(form);
    else {
      const next = items[form].findIndex(item=>!complete(item,attempts[form].responses[item.id]));
      const index = /^\d+$/.test(step ?? '') ? Math.min(items[form].length-1,Math.max(0,Number(step)-1)) : next;
      main.innerHTML = step === 'review' || index<0 ? review(form) : question(form,index);
    }
    if (focus) {
      main.querySelector('h1').focus({preventScroll:true});
      scrollTo(0,0);
    }
  }

  main.addEventListener('submit',event=>{
    if (event.target.matches('form[data-question]')) event.preventDefault();
  });
  main.addEventListener('change',event=>{
    const input = event.target;
    const block = input.closest('form[data-question]');
    if (!block || input.dataset.part === undefined) return;
    const {form} = current();
    const recent = read(form);
    if (recent?.result) {
      attempts[form] = recent;
      return render(true);
    }
    if (recent) attempts[form] = recent;
    const item = items[form].find(candidate=>candidate.id===block.dataset.question);
    const index = Number(input.dataset.part);
    const options = [...block.querySelectorAll(`input[data-part="${index}"]:checked`)];
    const message = block.querySelector('[data-selection-message]');
    if (item.type === 'multi' && options.length>item.parts[index].key.length) {
      input.checked = false;
      message.textContent = 'Clear one response before choosing another.';
      return;
    }
    const saved = attempts[form].responses[item.id] ??= [];
    saved[index] = input.tagName === 'SELECT' ? (input.value === '' ? [] : [Number(input.value)]) : options.map(control=>Number(control.value));
    message.textContent = '';
    save(form);
    const currentCount = answered(form);
    main.querySelector('[data-complete-count]').textContent = `${currentCount} of ${items[form].length} answered`;
    main.querySelector('progress').value = currentCount;
  });

  main.addEventListener('click',event=>{
    const action = event.target.closest('[data-submit]');
    if (action) {
      const form = action.dataset.submit;
      const saved = read(form);
      if (saved) attempts[form] = saved;
      const attempt = attempts[form];
      if (attempt.result || answered(form)!==items[form].length) return render(true);
      const earned = Object.fromEntries(items[form].map(item=>[item.id,grade(item,attempt.responses[item.id])]));
      attempt.result = {earned,score:Object.values(earned).reduce((sum,value)=>sum+value,0),submittedAt:Date.now()};
      save(form);
      return render(true);
    }
    if (event.target.closest('[data-print]')) return window.print();
    const link = event.target.closest('[data-practice-route]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button!==0) return;
    event.preventDefault();
    const target = new URL(link.href);
    go(target.searchParams.get('form'),target.searchParams.get('step'));
  });

  window.addEventListener('popstate',()=>render(true));
  window.addEventListener('pageshow',event=>{
    if (!event.persisted) return;
    for (const form of formNames) attempts[form] = read(form) ?? attempts[form];
    render();
  });
  window.addEventListener('storage',event=>{
    const form = formNames.find(form=>event.key===key(form));
    if (!form) return;
    attempts[form] = read(form) ?? empty();
    if (current().form===form || !current().form) render();
  });
  render();
})();
