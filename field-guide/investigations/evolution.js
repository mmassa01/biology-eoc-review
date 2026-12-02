window.EOC_LABS ??= {};
window.EOC_LABS.evolution = {
  title: 'The Finch Beak Challenge',
  standard: 'SB6d',
  question: 'When a drought changes the available seeds, what happens to inherited beak traits over a generation?',
  opening: 'On the Galápagos island of Daphne Major, drought changed the food available to medium ground finches. Watch an American goldfinch handle seeds, then use a simulation to test how inherited beak differences can affect survival. The filmed bird illustrates feeding. The results you collect come from a model inspired by the Galápagos study.',
  film: [
    {text: 'Watch this American goldfinch on a coneflower. Its beak lets it pick and handle individual seeds.', visual: 'finch'},
    {text: 'Now picture a different island and a different finch. On Daphne Major, a drought left a greater share of large, hard seeds for medium ground finches.', visual: 'finch',description:'The opening field shot gives way to a model with a greater share of large seeds.'},
    {text: 'Some already had deeper beaks. Some had shallower ones. The question is which birds could get enough food when the seed supply changed.', visual: 'finch',description:'Two beak depths are marked before the seed supply changes.'},
    {text: 'Keep that question in mind. In your model, you’ll change the seed mix and count who survives and which traits turn up in the next generation.', visual: 'finch',description:'A three-step model follows the starting adults, survivors, then offspring.'},
  ],
  predictions: [
    'Deep beaks become more common among offspring.',
    'Shallow beaks become more common among offspring.',
    'The share of each beak type stays about the same.',
  ],
  steps: [
    {
      title: 'Find the variation',
      directions: 'Before the drought, researchers had already measured differences in the depth of adult beaks. Use that first clue.',
      teach: 'Researchers measured beak depth and recorded the date of each measurement. To sort out cause and effect, put the beak measurements and the change in food in time order.',
      visualDescription: 'Two measured beak depths are shown under Before drought. The model then shows more large, hard seeds under After the seed supply changes.',
      question: 'When did the beak differences that selection could act on first exist?',
      options: [
        {label: 'Only after the surviving finches reproduced', hint: 'Reproduction can pass traits to offspring. The first clue is a measurement of the adults before eggs or offspring appear in this case.'},
        {label: 'Before the drought, among individuals in the same population', hint: 'The researchers measured different beaks before the seed supply changed.'},
        {label: 'During the drought, when each adult grew the beak it needed', hint: 'The different beak depths show up in the first measurements. Look for an explanation that starts with those existing differences.'},
      ],
      answer: 1,
      fresh: {
        question: 'Before birds begin hunting on a patch of dark soil, the local grasshoppers already include both light and dark individuals. Which clue is the starting variation?',
        options: [
          {label: 'The dark soil surface', hint: 'Soil color is part of the environment. Look for a difference among the grasshoppers themselves.'},
          {label: 'The number of birds that arrive', hint: 'Birds can create selection pressure. The clue here is a difference already present among the insects.'},
          {label: 'The light and dark body colors already present among the grasshoppers', hint: 'Both body colors existed before the birds began hunting.'},
        ],
        answer: 2,
      },
      takeaway: 'Individuals in a population already vary. An environmental change can affect which of their existing traits are useful.',
    },
    {
      title: 'Link survival to inheritance',
      directions: 'A beak trait can affect access to food. To explain a shift across generations, follow the trait from the starting adults to their offspring.',
      teach: 'Count which adults get enough food to survive. Then track how often their traits occur among their offspring.',
      visualDescription: 'Arrows connect starting adults, surviving adults, and offspring. Each group is a separate observation in the same investigation.',
      question: 'Which observation could connect an adult survival advantage to a change in the next generation?',
      options: [
        {label: 'More deep-beaked adults survive and reproduce, and their offspring tend to inherit deeper beaks.', hint: 'This combines a difference in survival and reproduction with evidence of inheritance.'},
        {label: 'More deep-beaked adults survive, but no adults reproduce.', hint: 'Survival can change who is still present. A next generation needs offspring that can inherit the trait.'},
        {label: 'All adults reproduce equally, and their chicks deepen their beaks through practice.', hint: 'Practice changes what an individual does. Look for an inherited difference and unequal survival or reproduction.'},
      ],
      answer: 0,
      fresh: {
        question: 'In a beetle population, dark markings are inherited. On dark soil, more dark-marked beetles survive and leave offspring. What would support a population change?',
        options: [
          {label: 'Light-marked adults each develop dark marks during their lives.', hint: 'That describes changes within adults. Compare the next generation with the starting population.'},
          {label: 'Dark markings occur in a greater share of offspring than in the starting population.', hint: 'Changes in the share of an inherited trait show up when you compare generations.'},
          {label: 'The soil remains the same color from year to year.', hint: 'Soil color is the condition. The evidence you need is a change in the share of a trait among beetles.'},
        ],
        answer: 1,
      },
      takeaway: 'If a heritable trait affects which individuals leave offspring, its frequency can change in the population over generations.',
    },
  ],
  trial: {
    counts: {deep:20, shallow:20, offspringSample:40},
    directions: 'Set up two seed conditions. Every tray starts with 20 deep-beaked and 20 shallow-beaked adults. Run two replicates per condition, record how many adults of each type survive, then count deep-beaked juveniles in a sample of 40 offspring per replicate. All counts are simulated.',
    variable: 'Comparison plan',
    options: [
      {
        id: 'unequal',
        label: 'Confounded run: change the seed mix and shorten one feeding period',
        control: 'Both groups begin with the same beak mix and seed count. Soft-seed survivors are counted after 10 days and hard-seed survivors after 5. A count taken earlier can be higher because there was less time for birds to die. These counts cannot isolate the effect of the seed mix.',
        rows: [
          ['Soft, run 1 · Day 10', 15, 14, 20],
          ['Soft, run 2 · Day 10', 14, 15, 19],
          ['Hard, run 1 · Day 5', 18, 11, 25],
          ['Hard, run 2 · Day 5', 17, 10, 26],
        ],
      },
      {
        id: 'matched',
        label: 'Change the seed mix and keep the feeding period equal',
        control: 'Both groups begin with the same beak mix and seed count and get 10 feeding days. Only the mix of softer and harder seeds differs.',
        rows: [
          ['Soft, run 1', 15, 14, 20],
          ['Soft, run 2', 14, 15, 19],
          ['Hard, run 1', 16, 6, 29],
          ['Hard, run 2', 15, 5, 30],
        ],
      },
      {
        id: 'same',
        label: 'Use mostly soft seeds in both groups',
        control: 'Both groups begin with the same beak mix and seed count and get 10 feeding days. Both receive mostly soft seeds.',
        rows: [
          ['A, run 1', 15, 14, 20],
          ['A, run 2', 14, 15, 19],
          ['B, run 1', 14, 14, 20],
          ['B, run 2', 15, 14, 21],
        ],
      },
    ],
    headers: ['Condition and replicate', 'Deep-beaked survivors out of 20', 'Shallow-beaked survivors out of 20', 'Deep-beaked offspring out of 40'],
    question: 'Which plan can test the effect of the seed mix on survival and offspring?',
    answerIds: ['matched'],
    hint: 'The seed mix needs to differ across the groups. Count the other conditions you changed. Feeding time, starting beak mix, and starting seed count should be the same.',
  },
  passage: [
    'On Daphne Major, field researchers followed medium ground finches through a drought and recorded which birds survived.',
    'During the drought, larger, harder seeds made up more of the available food, and deeper-beaked birds survived at higher rates.',
    'When a heritable beak trait helps more individuals survive and reproduce under a particular seed supply, that trait can become more common among offspring.',
    'The survival effects of beak depth can change when the food supply or competition changes.',
  ],
  citation: 2,
  citationFeedback: [
    'This describes the study location and observation. Find the sentence that links an inherited trait to reproduction and a shift among offspring.',
    'This supports a survival advantage during one drought. The claim about the next generation also needs an inheritance link.',
    'This sentence connects the seed supply to survival and reproduction, then explains how inheritance can change the share of a trait among offspring.',
    'This tells us when a survival advantage may change. Look for the sentence that explains how an existing trait can increase among offspring.',
  ],
  writing: {
    prompt: 'Explain how the harder seed mix affected beak-trait frequency in your simulation. Compare the starting share of deep-beaked adults (20 out of 40) with a matched trial’s share of deep-beaked offspring. Use both seed conditions, cite the passage, and connect survival and reproduction to inheritance. Keep your conclusion within this modeled seed supply.',
    claim: {
      label: 'Choose a claim supported by the matched comparison.',
      options: [
        'The hard-seed mix favored deep beaks in this simulation, and deep beaks made up a larger share of offspring.',
        'The drought made each surviving adult grow a deeper beak during the experiment.',
        'Deep beaks give birds an advantage under every food supply.',
      ],
      answer: 0,
    },
    evidence: {
      label: 'Choose results from the matched comparison that support your claim.',
      options: [
        'The soft-seed trial had 20 deep-beaked offspring out of 40, so no finches survived in the hard-seed trial.',
        'Both groups started at 20 deep-beaked adults out of 40. In run 1, the hard mix yielded 29 deep-beaked offspring out of 40 compared with 20 out of 40 on the soft mix.',
        'The American goldfinch opened a seed in the film, so beak frequency changed in the filmed population.',
      ],
      answer: 1,
    },
    reasoning: {
      label: 'Choose reasoning that explains the result across generations.',
      options: [
        'An organism’s need to reach food creates the inherited trait while it is feeding.',
        'The size of the starting flock is enough to tell which traits its young will inherit.',
        'Deep-beaked adults survived more often on the harder seeds, and the survivors contributed offspring that could inherit the trait.',
      ],
      answer: 2,
    },
  },
  transfer: {
    revisitSteps: [0, 1, 1],
    question: 'On pale sand, dark-backed beetles drop from 18 of 60 starting adults to 6 of 60 offspring. Shell color is inherited. Birds catch more dark-backed beetles. Which explanation fits the evidence?',
    options: [
      {label: 'Pale sand changed the shell color of individual dark beetles.', hint: 'The counts compare a starting group with offspring. They do not show adults changing color.'},
      {label: 'Since some dark beetles survived, predation could not change the trait’s frequency.', hint: 'A trait can decrease in frequency while still being present in the population.'},
      {label: 'On pale sand, dark-backed beetles were more likely to be caught and left fewer offspring, so dark backs became less common.', hint: 'This links differing survival to the lower frequency of the inherited trait in the offspring.'},
    ],
    answer: 2,
    takeaway: 'Natural selection can increase or decrease a trait’s frequency. Here, dark backs went from 30% of adults to 10% of offspring because the pale habitat and predation favored the other color.',
  },
  sources: [
    {title: 'Boag and Grant, Intense Natural Selection in a Population of Darwin’s Finches (1981)', url: 'https://pubmed.ncbi.nlm.nih.gov/17802577/'},
    {title: 'Grant and Grant, Evolution of Character Displacement in Darwin’s Finches (2006)', url: 'https://pubmed.ncbi.nlm.nih.gov/16840700/'},
    {title: 'American goldfinch footage by Dennis.insect.filmer, CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:American_goldfinch.webm'},
  ],
};
