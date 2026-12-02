(() => {
  'use strict';

  const content = {
    marsh: {
      title: 'Help the field team explain the wilting grass',
      purpose: 'The mud is wet, yet the grass is drooping. Could saltier water explain the change?',
      imageAlt: 'A coastal marsh with water spreading among the grass.',
      imageCaption: 'Coastal marsh · Field reenactment',
      graphic: {
        title: 'Two solutions, one fair comparison',
        cells: [['Cup A', 'Fresh water · 0% salt'], ['Cup B', 'Saltier water · 3% salt']],
        caption: 'Match the tissue and soak time. Weigh each piece before and after.'
      },
      route: [
        ['Watch the tide', 'Notice when the grass starts to droop.'],
        ['Follow water and weigh tissue', 'Watch the cell, then compare two samples at the balance.'],
        ['Explain the change', 'Use a measurement and the passage to support your claim.']
      ]
    },
    peas: {
      title: 'Find what a yellow pea plant can pass on',
      purpose: 'The grower can see the seed color. Your job is to find out what the plant carries.',
      imageAlt: 'A pea plant in the greenhouse.',
      imageCaption: 'Pea plant · Greenhouse observation',
      graphic: {
        title: 'One visible color, two possible allele pairs',
        cells: [['YY','Yellow'], ['Yy','Yellow']],
        caption: 'Seed color alone leaves both possibilities open.'
      },
      route: [
        ['Watch for the clue', 'Look at the yellow pea and make a prediction.'],
        ['Test a cross', 'Compare possible crosses, then count two matching trays.'],
        ['Report what it carried', 'Use the tray counts and a sentence from the passage.']
      ]
    },
    creek: {
      title: 'What changed in the creek after the storm?',
      purpose: 'You’re on the creek crew. You spot fewer redfish tails and a green tint in the water. Which readings could explain what changed?',
      imageAlt: 'A redfish tips forward in the shallows near marsh grass.',
      imageCaption: 'Tidal creek · Field reenactment',
      graphic: {
        title: 'Build a record across time',
        cells: [['Day 0','Before the change'], ['Day 2','Early check'], ['Day 5','Later check']],
        caption: 'The color of the creek is a clue. Use readings taken on different days to test an explanation.'
      },
      route: [
        ['Watch the field clue', 'Compare the redfish sightings and water on the two visits.'],
        ['Choose what to measure', 'Run the matched tanks and record what changes over time.'],
        ['Explain the pattern', 'Use the trial results and cite a sentence that explains them.']
      ]
    },
    finch: {
      title: 'What happens when seeds get harder to crack?',
      purpose: 'A drought changes the seed supply. Use a model of ground finches to see which birds survive and what their young inherit.',
      imageAlt: 'An American goldfinch perched on a seed head.',
      imageCaption: 'American goldfinch · Feeding observation',
      graphic: {
        title: 'Same starting birds, two seed supplies',
        cells: [['More soft seeds','20 deep beaks · 20 shallow beaks'], ['More hard seeds','20 deep beaks · 20 shallow beaks']],
        caption: 'Count the surviving adults first. Then check the next generation.'
      },
      route: [
        ['Watch how a bird handles a seed', 'Use what you notice to make a prediction.'],
        ['Change the seed supply', 'Compare survival and count traits among the young.'],
        ['Explain what changed', 'Use the counts to support a claim about the population.']
      ]
    }
  };

  const benchChecks = {
    classification: [
      ['Compare the scans', 'Use the wing surface. Mark a detail unresolved if the view is too far away.'],
      ['Record each plan', 'Save the results so you can compare which plan let you see the same feature on all four insects.']
    ],
    ecology: [
      ['Day 0','Record the starting oxygen.'],
      ['Day 2','Compare the algae signal.'],
      ['Day 5','Check oxygen again, then record the run.']
    ],
    evolution: [
      ['Starting adults', 'Check the starting number of each beak type.'],
      ['Surviving adults', 'Compare how many of each type survived.'],
      ['Next generation','Count the trait among the young, then record the run.']
    ]
  };

  const escape = value => String(value).replace(/[&<>"']/g, character =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[character]);

  function items(rows) {
    return rows.map(([name,detail]) =>
      `<li><strong>${escape(name)}</strong><span>${escape(detail)}</span></li>`).join('');
  }

  function render(key, paths) {
    const spec = content[key];
    if (!spec) return '';
    return `<section class="lab-mission lab-mission--${key}" aria-labelledby="lab-mission-title">
      <div class="lab-mission-hero">
        <div class="lab-mission-copy">
          <h2 id="lab-mission-title">${escape(spec.title)}</h2>
          <p>${escape(spec.purpose)}</p>
          <figure class="lab-mission-diagram">
            <figcaption>${escape(spec.graphic.title)}</figcaption>
            <ul>${items(spec.graphic.cells)}</ul>
            <p>${escape(spec.graphic.caption)}</p>
          </figure>
          <label class="lab-mission-audio">
            <span>Mission briefing</span>
            <audio controls preload="none" aria-label="Play mission briefing" src="${escape(paths.audio)}"></audio>
          </label>
          <a class="lab-mission-next" href="#${escape(paths.target ?? 'mission-film-start')}">Go to the field clip</a>
        </div>
        <figure class="lab-mission-photo">
          <img src="${escape(paths.image)}" width="1280" height="720" alt="${escape(spec.imageAlt)}" fetchpriority="high">
          <figcaption>${escape(spec.imageCaption)}</figcaption>
        </figure>
      </div>
      <ol class="lab-mission-route">${items(spec.route)}</ol>
    </section>`;
  }

  function bench(key) {
    if (!Object.hasOwn(benchChecks,key)) return '';
    return `<aside class="lab-mission-bench" aria-label="What to look for at the bench">
      <h3>What to look for</h3><ol>${items(benchChecks[key])}</ol></aside>`;
  }

  window.LabMission = {render, bench};
})();
