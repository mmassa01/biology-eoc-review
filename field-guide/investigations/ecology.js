window.EOC_LABS ??= {};
window.EOC_LABS.ecology = {
  title: 'The Creek Went Quiet',
  standard: 'SB5a, SB5c',
  question: 'Could runoff change a tidal creek enough to drive fish away?',
  opening: 'You’re part of a coastal monitoring crew. On a return visit after a storm, you spot fewer redfish tails and notice a green tint in the water. The crew watches for the same length of time at a similar tide. Build a comparison that can explain what might have changed.',
  predictions: [
    'Extra nutrients changed the water conditions.',
    'Changes in water movement affected the fish.',
    'The fish were just harder to spot in murky water.',
  ],
  film: [
    {visual: 'redfish', text: 'Spot the redfish tail and add it to the crew’s tally.'},
    {visual: 'marsh', text: 'An overnight storm passes. The crew returns to the same spot at a similar tide and watches for the same length of time.'},
    {visual: 'marsh', text: 'The crew spots far fewer redfish tails and notices a green tint. What could you measure to find out what changed?'}
  ],
  steps: [
    {
      title: 'Choose a reading that tests the clue',
      visualDescription: 'The model timeline starts with a dissolved oxygen reading on Day 0, adds an algae measurement on Day 2, and checks dissolved oxygen again on Day 5. A green-water photo records color alone.',
      directions: 'Start with the green water. Choose the pair of measurements that would let you track a possible change in the fish’s habitat.',
      teach: 'A green tint can signal a bloom. Fish use dissolved oxygen, which can change over the course of a week.',
      question: 'Which measurements would help you find out whether a bloom was followed by a change that could affect fish?',
      options: [
        {label: 'An estimate of how much algae is in the water and repeated dissolved oxygen readings', hint: ''},
        {label: 'A photograph of the green water at the end of the week', hint: 'The photograph documents color at one moment. It cannot tell you how much oxygen was available to fish or when it changed.'},
        {label: 'The number of boats at the ramp and the height of the tide', hint: 'Those observations describe how people used the creek and what the tide was doing. Which two measurements would track the possible bloom and the water fish breathe?'},
      ],
      answer: 0,
      fresh: {
        question: 'At a pond, algae are easy to spot. The teacher asks whether fish had less oxygen a few days later. What extra record would answer that question?',
        options: [
          {label: 'Weekly photos of the shoreline', hint: 'Photos show visual changes. Use a measurement that tells you how much oxygen is available in the water.'},
          {label: 'Dissolved oxygen readings taken at the same time of day before and after the bloom', hint: ''},
          {label: 'The amount of rain that fell after the first sample', hint: 'Rain may provide context for a bloom. A reading in the water is needed to tell whether oxygen fell.'},
        ],
        answer: 1,
      },
      takeaway: 'Take algae and dissolved oxygen readings across time. A single green-water photo cannot show what happened to the fish’s oxygen supply.',
    },
    {
      title: 'Set up a fair comparison',
      visualDescription: 'Two matched tanks use the same source water, light, temperature, and circulation. The circulation arrows keep moving in both tanks. A pulse of nutrients goes into one tank only.',
      directions: 'Watch for the second change. Water movement can affect oxygen, too. Choose how to compare the tanks before you run the test.',
      teach: 'A control makes it easier to tell which change caused a result. Both water movement and nutrients can affect the habitat.',
      question: 'Which setup isolates the effect of adding a pulse of nutrients?',
      options: [
        {label: 'Add nutrients to one group and turn off its circulation', hint: 'Nutrients and circulation changed together. If oxygen drops, either change could help explain the result.'},
        {label: 'Add nutrients to one group, and match circulation, light, temperature, and starting water across both groups', hint: ''},
        {label: 'Add nutrients to all tanks, then compare the three readings from those tanks', hint: 'Repeats help check consistency. The test also needs a group without the added nutrient pulse for comparison.'},
      ],
      answer: 1,
      fresh: {
        question: 'A second class tests nutrients in freshwater tanks. They keep circulation and temperature the same. What should they do with the lamps?',
        options: [
          {label: 'Use the same lamp schedule for every tank', hint: ''},
          {label: 'Leave the lamps on longer for tanks that get extra nutrients', hint: 'Algae also respond to light. Matching the lamp schedule helps isolate the added nutrients.'},
          {label: 'Turn off the lamps for the comparison tanks only', hint: 'That changes light at the same time as nutrients. Match the light conditions across both groups.'},
        ],
        answer: 0,
      },
      takeaway: 'Change the nutrient treatment and hold the other conditions steady. Repeat the test in separate tanks so you can compare patterns across replicates.',
    },
  ],
  trial: {
    directions: 'Compare three tanks that receive a nutrient pulse with three tanks that receive no added nutrients. Record dissolved oxygen on Day 0, an algae signal on Day 2, and dissolved oxygen again on Day 5. The lab advances simulated days when you run a plan. Run both plans to see which supports a stronger conclusion.',
    variable: 'Tank comparison',
    options: [
      {
        id: 'matched',
        label: 'Match circulation and change only the nutrients',
        control: 'All tanks start with the same source water and use the same light schedule, temperature, and circulation. Only one group receives extra nutrients. Algae signal uses relative units. Higher values indicate more algae in the model.',
        rows: [
          ['No added nutrients', '1', '7.4', '12', '7.0'],
          ['No added nutrients', '2', '7.6', '14', '7.2'],
          ['No added nutrients', '3', '7.5', '13', '7.1'],
          ['Extra nutrients', '1', '7.4', '38', '2.8'],
          ['Extra nutrients', '2', '7.6', '40', '2.5'],
          ['Extra nutrients', '3', '7.5', '36', '2.7'],
        ],
      },
      {
        id: 'mixed',
        label: 'Change nutrients and circulation together',
        control: 'The tanks with no added nutrients are circulated. The extra-nutrient tanks have still water. Both groups use the same light, temperature, and starting water. The two simultaneous changes make this a weaker test of nutrients alone.',
        rows: [
          ['No added nutrients, circulated', '1', '7.4', '12', '7.0'],
          ['No added nutrients, circulated', '2', '7.6', '14', '7.2'],
          ['No added nutrients, circulated', '3', '7.5', '13', '7.1'],
          ['Extra nutrients, still water', '1', '7.4', '38', '2.0'],
          ['Extra nutrients, still water', '2', '7.6', '40', '1.6'],
          ['Extra nutrients, still water', '3', '7.5', '36', '1.8'],
        ],
      },
    ],
    headers: ['Tank condition', 'Replicate', 'Day 0 oxygen (mg/L)', 'Day 2 algae signal (relative units)', 'Day 5 oxygen (mg/L)'],
    question: 'Which plan gives you the strongest evidence about the effect of nutrients by themselves?',
    answerIds: ['matched'],
    hint: 'The largest oxygen drop can be tempting. Check which plan kept circulation the same, so nutrients were the only condition you changed.',
  },
  passage: [
    'Dissolved oxygen is oxygen present in the water that fish and most other aquatic animals use for respiration.',
    'Rainwater can carry nitrogen and phosphorus from land into streams and estuaries.',
    'An influx of nutrients can make algae grow rapidly and cause a visible bloom.',
    'When bloom material dies, microbes break it down and use dissolved oxygen, so oxygen levels can fall.',
    'Wind and currents can mix water, which may help bring oxygen into parts of an estuary.',
  ],
  citation: 3,
  citationFeedback: [
    'This sentence explains why fish need oxygen. Look for a sentence that explains what removes oxygen after a bloom.',
    'This sentence explains how nutrients can reach the creek. Look for what happens after the algae die.',
    'This sentence links the added nutrients to a bloom. Look for the next link that explains the oxygen drop.',
    'This sentence connects dead algal material, microbial decomposition, and lower dissolved oxygen.',
    'This sentence shows why circulation matters to the comparison. Look for the process that uses oxygen after a bloom.',
  ],
  writing: {
    prompt: 'Write a paragraph for the monitoring crew. Make a claim about the effect of extra nutrients in the matched tanks. Compare two oxygen measurements from the same day, include their units, and cite the sentence that explains how the bloom could lower oxygen. Predict how fish might respond if oxygen stays low, and name something you could measure in the creek to test that prediction.',
    claim: {
      label: 'Choose a claim you can defend with the tank results.',
      options: [
        'The nutrient source that entered the real creek has been identified.',
        'In the matched tank model, extra nutrients were followed by more algae and lower dissolved oxygen.',
        'Runoff has the same effect on dissolved oxygen in all creeks.',
      ],
      answer: 1,
    },
    evidence: {
      label: 'Choose the comparison that directly shows the effect on dissolved oxygen.',
      options: [
        'Replicate 1 of both matched groups had 7.4 mg/L oxygen on Day 0.',
        'The Day 2 algae signal was 38 relative units in extra-nutrient replicate 1.',
        'On Day 5, matched replicate 1 had 2.8 mg/L with extra nutrients and 7.0 mg/L with no added nutrients.',
      ],
      answer: 2,
    },
    reasoning: {
      label: 'Choose the reasoning that connects the trial to the passage and names a field check.',
      options: [
        'Microbes can use oxygen as they break down dead algae. Repeated oxygen and algae measurements in the creek could test whether it followed the tank pattern.',
        'The green color tells us exactly how much oxygen was available at every point in the creek.',
        'Because the tank comparison used replicates, it identifies what happened at the creek after the storm.',
      ],
      answer: 0,
    },
  },
  transfer: {
    revisitSteps: [0, 1, 1],
    question: 'At a tidal pond, oxygen fell from 6.8 to 3.1 mg/L after a bloom. An aerator also failed that week. Which follow-up would best test whether the bloom contributed to the oxygen decline?',
    options: [
      {label: 'Compare water color at two spots after the aerator restarts.', hint: 'Color alone cannot separate oxygen changes due to the bloom from changes due to aeration.'},
      {label: 'Use replicated tanks with the same aeration, add dead algae to one group only, and track oxygen over time.', hint: ''},
      {label: 'Switch off aeration and add dead algae in the same tanks, then measure their oxygen once.', hint: 'That changes both possible causes at once and does not show how the change unfolded.'},
    ],
    answer: 1,
    takeaway: 'Choose a comparison that changes one cause at a time. Replicated oxygen readings from matched tanks can test whether decaying bloom material contributes to lower oxygen under those conditions.',
  },
  sources: [
    {title: 'Georgia Department of Education · Science standards guidance for SB5', url: 'https://inspire.gadoe.org/user-files/9391da0f-5dd6-4e64-8075-9bab16f9cf44.pdf#page=29'},
    {title: 'NOAA National Ocean Service · What is eutrophication?', url: 'https://oceanservice.noaa.gov/facts/eutrophication.html'},
    {title: 'NOAA National Ocean Service · Monitoring estuaries', url: 'https://oceanservice.noaa.gov/education/tutorial_estuaries/est10_monitor.html'},
    {title: 'U.S. Environmental Protection Agency · Indicators: Dissolved Oxygen', url: 'https://www.epa.gov/national-aquatic-resource-surveys/indicators-dissolved-oxygen'},
  ],
};
