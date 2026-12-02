window.EOC_CHAPTERS ??= {};
window.EOC_CHAPTERS.evolution = [
  {
    id: 'chance',
    title: 'Finch Beaks: Selection or Chance?',
    question: 'Can the same rise in deep beaks come from two different processes?',
    standards: ['SB6d'],
    opening: 'The Finch Beak Challenge showed a food-related advantage. Now compare that matched seed test with a small, randomly drawn group. Both start with 20 deep-beaked adults out of 40.',
    film: {
      visual: 'finch',
      text: 'Watch this American goldfinch handle a seed. Our island model asks a different question. A beak trait might affect who gets food, or a small group might end up with more of that trait by chance. Open both records. Look at how the birds were selected and how the trait changed across repeats.',
      description: 'An American goldfinch picks seeds. Two simulated records start with 20 of 40 birds with deep beaks. A hard-seed trial counts 29 of 40 offspring with deep beaks, and a random draw counts 7 of 10 founders with deep beaks before breeding. The proportions are close. Compare what happened before each count.',
    },
    lab: {
      directions: 'Open both records. For each result, divide the deep-beak count by the size of the group if you want a percentage. Track whether the records count offspring or a random sample of adults.',
      headers: ['Condition', 'Deep-beaked at start', 'Deep-beaked at end', 'What was counted'],
      runs: [
        {
          id: 'matched-seeds',
          label: 'Open the matched seed trials',
          note: 'These are the two matched hard-seed and soft-seed repeats from the Finch Beak Challenge. Feeding time, seed count, and starting groups were held constant. Deep-beaked adults survived at higher rates than shallow-beaked adults in both hard-seed repeats.',
          rows: [
            ['Hard seeds, run 1', '20 of 40 (50%)', '29 of 40 (72.5%)', 'Offspring'],
            ['Hard seeds, run 2', '20 of 40 (50%)', '30 of 40 (75%)', 'Offspring'],
            ['Soft seeds, run 1', '20 of 40 (50%)', '20 of 40 (50%)', 'Offspring'],
            ['Soft seeds, run 2', '20 of 40 (50%)', '19 of 40 (47.5%)', 'Offspring'],
          ],
        },
        {
          id: 'random-draws',
          label: 'Open the random founder draws',
          note: 'For each repeat, start over with 40 adults and draw 10 without replacement. Every adult has the same chance of being drawn, and the count is taken before any breeding. The three draws illustrate plausible simulated outcomes.',
          rows: [
            ['Random draw, run 1', '20 of 40 (50%)', '7 of 10 (70%)', 'Founding adults'],
            ['Random draw, run 2', '20 of 40 (50%)', '3 of 10 (30%)', 'Founding adults'],
            ['Random draw, run 3', '20 of 40 (50%)', '5 of 10 (50%)', 'Founding adults'],
          ],
        },
      ],
    },
    checkpoint: {
      claim: {
        question: 'Hard-seed run 1 and random draw 1 ended with close percentages. Which explanation fits the way each result was produced?',
        options: [
          {label: 'Natural selection fits both results because the final shares are similar.', hint: 'Look at how the groups were formed. Did every adult have the same chance of entering one of them?'},
          {label: 'Selection fits the hard-seed result. Genetic drift fits the random founder result.', hint: ''},
          {label: 'Genetic drift fits both results because the starting proportions were equal.', hint: 'A common starting proportion makes the comparison possible. Check whether there was a survival advantage in the seed trials.'},
        ],
        answer: 1,
      },
      evidence: {
        question: 'Which combined evidence best supports that explanation?',
        options: [
          {label: 'Deep beaks aided survival on hard seeds, with 29 and 30 of 40 deep-beaked offspring. Equal-chance draws picked 7, 3, and 5 of 10 adults with deep beaks.', hint: ''},
          {label: 'The seed and founder trials each started with 20 deep-beaked adults out of 40. Matching initial shares show that both processes gave the same outcome.', hint: 'Compare end values and the way they were produced. Equal starting counts do not identify a mechanism.'},
          {label: 'The first founder draw had 70% deep-beaked adults, close to 72.5% in the first hard-seed trial, so the draw also favored deep beaks.', hint: 'The draw rule gave every adult an equal chance. A similar end percentage can have a different cause.'},
        ],
        answer: 0,
      },
    },
    transfer: {
      question: 'A storm carries 12 randomly selected lizards to a new island. Half of the founders have stripes, compared with one quarter of the mainland population. The researchers count the founders as they arrive. Which explanation fits?',
      options: [
        {label: 'Selection for stripes on the new island increased offspring survival.', hint: 'Pay attention to when the count happened. The researchers counted the founders as they arrived.'},
        {label: 'The storm caused stripes to develop independently on half of the lizards.', hint: 'The storm moved lizards that already had stripes or no stripes.'},
        {label: 'A small random founder sample had a different stripe frequency from its source.', hint: ''},
      ],
      answer: 2,
      takeaway: 'Check the mechanism. An inherited advantage can drive selection, while a small random sample can shift a trait frequency through drift.',
    },
    sources: [
      {title: 'Georgia Department of Education · Biology standards guidance for SB6d', url: 'https://inspire.gadoe.org/user-files/9391da0f-5dd6-4e64-8075-9bab16f9cf44.pdf#page=32'},
      {title: 'Boag and Grant · Natural selection in Darwin’s finches', url: 'https://pubmed.ncbi.nlm.nih.gov/17802577/'},
    ],
  },
  {
    id: 'fossils',
    title: 'A Fossil with a Wrist',
    question: 'What can fossils and living DNA tell us about the origin of limbs?',
    standards: ['SB6a', 'SB6c'],
    opening: 'A museum has a fish fossil with fin rays and a wrist-like joint. The team needs a label that explains how this evidence fits the origin of limbs.',
    film: {
      visual: 'fossil',
      text: 'Imagine examining a fish fossil with fins, scales, and bones that meet at a wrist-like joint. What can one fossil tell us about the history of limbs? Open the fossil record and the study of living relatives. Find what each kind of evidence contributes.',
      description: 'An animated diagram illustrates Tiktaalik’s fin rays and wrist-like joint and compares fossil evidence with a separate line of evidence from living species’ DNA.',
    },
    lab: {
      directions: 'Open two evidence files. Use the specimen notes to identify structures visible in the fossil. Then compare the result from genome studies of living animals. Keep the rock age, anatomy, and DNA findings separate in your notes.',
      headers: ['Evidence file', 'What researchers examined', 'What they found'],
      runs: [
        {
          id: 'fossil-record',
          label: 'Inspect the dated fossil record',
          note: 'The anatomical finding comes from the original Tiktaalik study. This record reports an approximate age for the fossil-bearing rock and a simplified subset of the observed traits.',
          rows: [
            ['Rock context', 'Fossil-bearing rock from the Late Devonian', 'About 375 million years old'],
            ['Fin anatomy', 'Tiktaalik fin bones and outer tissues', 'Fin rays and a wrist-like joint'],
            ['Other anatomy', 'Tiktaalik skull and body covering', 'Mobile neck and fishlike scales'],
          ],
        },
        {
          id: 'living-genomes',
          label: 'Compare genomes of living relatives',
          rows: [
            ['Comparative proteins', 'Hundreds of matched proteins from living species', 'The protein tree groups lungfish and tetrapods more closely than either with coelacanths'],
            ['DNA outside genes', 'Conserved DNA regions from living lungfish, coelacanths, and tetrapods', 'The DNA tree supports the same branching pattern as the proteins'],
            ['Anatomy comparison', 'Lobed fins and tetrapod forelimbs', 'Corresponding bones provide a second clue to shared ancestry'],
          ],
        },
      ],
    },
    checkpoint: {
      claim: {
        question: 'Which museum label makes the strongest claim supported by both evidence files?',
        options: [
          {label: 'All living land vertebrates descended directly from the individual Tiktaalik specimen.', hint: 'A fossil can record an early trait. Neither evidence file traces descent to this single specimen.'},
          {label: 'Modern lungfish developed from the first land vertebrates, as shown by the living DNA study.', hint: 'A closer relationship on an evolutionary tree points to a shared ancestor of the living groups.'},
          {label: 'Fossils record part of the history of limb-like structures, and living DNA helps identify related branches.', hint: ''},
        ],
        answer: 2,
      },
      evidence: {
        question: 'Which evidence pair best supports the museum label?',
        options: [
          {label: 'The fossil came from Canada, and its Late Devonian rock layer dates to about 375 million years ago.', hint: 'Those observations show when and where the fossil occurred. Look for evidence about structure and relationships too.'},
          {label: 'The fossil combines fin rays with a wrist-like joint. Genome comparisons link living lungfish and tetrapods.', hint: ''},
          {label: 'Tiktaalik had fishlike scales on its body, and living lungfish and coelacanths still spend their lives in water.', hint: 'A familiar feature can tell you something about the animal, but this pair leaves out the limb-like anatomy and genetic relationship.'},
        ],
        answer: 1,
      },
    },
    transfer: {
      question: 'A newly found marine mammal fossil has an ankle structure similar to that of hoofed mammals. DNA comparisons among living animals group whales with hoofed mammals more closely than with true seals. Which inference uses both observations?',
      options: [
        {label: 'The ankle structure and DNA relationship agree with a shared ancestor for whales and hoofed mammals.', hint: ''},
        {label: 'The ankle structure proves the fossil individual was the direct ancestor of living whales.', hint: 'Shared structures support relatedness. They cannot show that this individual was a direct ancestor.'},
        {label: 'Whales and seals must be closer relatives because both live in water.', hint: 'Living in water is a similar habitat. Compare the inherited anatomy and DNA evidence.'},
      ],
      answer: 0,
      takeaway: 'A dated fossil gives a historical record of traits. Comparisons of anatomy and living DNA can reinforce the same branching explanation.',
    },
    sources: [
      {title: 'Daeschler, Shubin, and Jenkins · A Devonian tetrapod-like fish', url: 'https://pubmed.ncbi.nlm.nih.gov/16598249/'},
      {title: 'Meyer and colleagues · Lungfish genomes and the origin of land vertebrates', url: 'https://www.nature.com/articles/s41586-021-03198-8'},
    ],
  },
  {
    id: 'speciation',
    title: 'Back on the Same Island',
    question: 'After an island barrier disappears, which evidence shows that two bird groups still exchange fewer genes?',
    standards: ['SB6b'],
    opening: 'Two fictional songbird groups were separated for many generations. A land connection returns. Use records collected before and after the groups meet to investigate whether they still breed with one another.',
    film: {
      visual: 'finch',
      text: 'These are American goldfinch images. Our model follows two fictional songbird groups separated when a channel opened. Years later, the groups can meet again. Separate living areas and different songs offer clues. To test for a lasting breeding barrier, compare records from birds with the same chance to meet.',
      description: 'American goldfinch footage introduces two fictional songbird populations. A map shows a channel separating the groups, then a land connection that gives them the same chance to meet. In the model, 16 of 20 north pairs and 15 of 20 south pairs produced fertile offspring, compared with 2 of 20 mixed pairs.',
    },
    lab: {
      directions: 'Compare the field observations and the matched pairing records. In the pairing model, each group has twenty opportunities to meet and breed under the same conditions. Record which comparisons can show a breeding barrier.',
      headers: ['Record', 'Opportunity to breed', 'Observation'],
      runs: [
        {
          id: 'separated',
          label: 'Review the island observations',
          note: 'These records were collected before the groups could encounter one another.',
          rows: [
            ['North and south groups', 'No chance to meet across the channel', 'No mixed pairs reported'],
            ['North and south songs', 'Recorded on separate shores', 'Average song patterns differ'],
          ],
        },
        {
          id: 'same-habitat',
          label: 'Compare pairings after contact',
          note: 'The populations have equal opportunities to meet in this simulation. Pairing outcomes do not establish why any barrier formed.',
          rows: [
            ['North × north', '20 pair opportunities', '16 pairs produced fertile young'],
            ['South × south', '20 pair opportunities', '15 pairs produced fertile young'],
            ['North × south', '20 pair opportunities', '2 pairs produced fertile young'],
          ],
        },
      ],
    },
    checkpoint: {
      claim: {
        question: 'Which conclusion is best supported after the two bird groups meet again?',
        options: [
          {label: 'Successful breeding is much less common between the groups than within them, even where both can meet.', hint: ''},
          {label: 'The birds belong to completely isolated species because they originally lived on different shores.', hint: 'Check what happened after they could meet. Geographic separation alone cannot settle the question.'},
          {label: 'Song differences caused the reduced breeding in the mixed pairs.', hint: 'The study compared pairing groups. It did not keep other traits fixed and change only the song.'},
        ],
        answer: 0,
      },
      evidence: {
        question: 'Which record gives the strongest evidence for a partial breeding barrier?',
        options: [
          {label: 'Field recordings on separate shores showed different average song patterns in the north and south groups.', hint: 'Different songs are an observation. Compare reproductive outcomes when the birds have the same chance to meet.'},
          {label: 'No mixed pairs were reported while the channel separated the north and south groups and kept them from meeting.', hint: 'They could not meet across the channel. Look for differences in successful breeding after that barrier disappeared.'},
          {label: 'Fertile young came from 2 of 20 mixed pairs, 16 of 20 north pairs, and 15 of 20 south pairs when all could meet.', hint: ''},
        ],
        answer: 2,
      },
    },
    transfer: {
      question: 'Two mountain flower populations differ in petal color. After they spread into the same meadow, pollen moves between them and mixed crosses regularly yield fertile offspring. Which conclusion fits the evidence?',
      options: [
        {label: 'Different colors demonstrate a strong barrier to gene flow.', hint: 'A visible difference can persist even when populations still exchange genes.'},
        {label: 'The two populations differ in appearance, and the successful crosses show that gene flow can continue.', hint: ''},
        {label: 'Living together again proves that the populations have become identical.', hint: 'The observations show that crosses can succeed. The petal color difference is still real.'},
      ],
      answer: 1,
      takeaway: 'To test for reproductive isolation, check what happens when individuals from different populations can meet and breed.',
    },
    sources: [
      {title: 'Grant and Grant · Secondary contact in Darwin’s finches', url: 'https://pubmed.ncbi.nlm.nih.gov/19918081/'},
      {title: 'Lamichhaney and colleagues · Genomic evidence of hybrid speciation in Darwin’s finches', url: 'https://pubmed.ncbi.nlm.nih.gov/29170277/'},
    ],
  },
  {
    id: 'resistance',
    title: 'Why More Beetles Survived',
    question: 'How can a treatment change which inherited traits are common in a garden beetle population?',
    standards: ['SB6e'],
    opening: 'A garden crew notices that a treatment affects fewer beetles over time. Inspect records from matched simulated plots to find out what changed in the population.',
    film: {
      visual: 'beetle',
      text: 'Watch this leaf beetle feed. In our garden model, some beetles already carry an inherited trait that helps them survive a treatment. Other beetles are more susceptible. Open both plot records. Follow who leaves young, then compare how common the inherited trait becomes.',
      description: 'A leaf beetle feeds. Two simulated plot records each start with 8 out of 100 adults carrying inherited tolerance. At generation 4, the treated and comparison plots have 62 and 9 tolerant young out of 100, respectively. Compare which adults left offspring under each condition.',
    },
    lab: {
      directions: 'Compare two simulated garden plots with equal starting populations. The model samples 100 young beetles from each plot. Calculate the fraction of young with the inherited tolerance trait.',
      headers: ['Plot', 'Tolerant adults at start', 'First generation adults with offspring', 'Tolerant young by generation 4'],
      runs: [
        {
          id: 'treated',
          label: 'Open the treated plot record',
          rows: [['Treated', '8 of 100', '6 of 8 tolerant and 5 of 92 susceptible', '62 of 100']],
        },
        {
          id: 'control',
          label: 'Open the comparison plot record',
          rows: [['No treatment', '8 of 100', '6 of 8 tolerant and 69 of 92 susceptible', '9 of 100']],
        },
      ],
    },
    checkpoint: {
      claim: {
        question: 'Which mechanism best explains why tolerance became much more common in the treated plot?',
        options: [
          {label: 'Treatment taught most adults how to survive, and the newly learned behavior passed directly to young.', hint: 'The first column shows that tolerance was already present. Check which group left offspring.'},
          {label: 'Adults with the existing inherited trait were more likely to leave offspring under treatment.', hint: ''},
          {label: 'The treatment reduced survival equally for both types, so chance is the only possible explanation.', hint: 'Compare the proportion of tolerant and susceptible adults that left offspring in the treated plot.'},
        ],
        answer: 1,
      },
      evidence: {
        question: 'Which result distinguishes selection under treatment from a shift that happened in both plots?',
        options: [
          {label: 'Before treatment began, the count in each plot was 8 tolerant adults and 92 susceptible adults, for a total of 100 adults in each plot.', hint: 'That establishes a starting point. Compare what happened after the start.'},
          {label: 'In both the treated and untreated plots, 6 of the 8 tolerant adults had offspring, so treatment made no difference to either population.', hint: 'Also compare susceptible adults and look at the next generations.'},
          {label: 'Under treatment, 6 of 8 tolerant versus 5 of 92 susceptible adults left offspring. By generation 4, 62% were tolerant versus 9% without treatment.', hint: ''},
        ],
        answer: 2,
      },
    },
    transfer: {
      question: 'In two model weed plots, 5% of seedlings begin with an inherited tolerance trait. In a treated plot, those plants leave more seeds and tolerance rises to 48%. In the untreated plot, it stays near 5%. What do these data support?',
      options: [
        {label: 'The treatment favored an existing inherited trait, changing its frequency over generations.', hint: ''},
        {label: 'The treatment changed every adult into a genetically tolerant plant.', hint: 'Tolerance was present at the start. Follow which plants left more seeds and which trait became more common among offspring.'},
        {label: 'Because the starting shares matched, treatment could not affect relative reproductive success.', hint: 'Matching the starting shares helps isolate what happened after treatment.'},
      ],
      answer: 0,
      takeaway: 'When a pressure favors individuals with an inherited trait, their offspring can make that trait more common in the population.',
    },
    sources: [
      {title: 'U.S. Environmental Protection Agency · Pesticide resistance', url: 'https://www.epa.gov/pesticide-registration/slowing-and-combating-pest-resistance-pesticides'},
      {title: 'Katja Schulz · Leaf beetle eating broadleaf plantain, excerpt with new narration, CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Leaf_beetle_eating_broadleaf_plantain.webm'},
      {title: 'Creative Commons Attribution 2.0 Generic license', url: 'https://creativecommons.org/licenses/by/2.0/'},
    ],
  },
];
