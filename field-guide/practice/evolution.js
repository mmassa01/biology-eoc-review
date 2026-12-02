(window.EOC_PRACTICE_BANK ??= {}).evolution = {
  A: [
    {
      id: 'A-evolution-01', skill: 'SB6a', dok: 1,
      parts: [{
        prompt: 'Which finding about Earth made it possible for scientists to account for many successive changes in the fossil record?',
        options: ['Many fossils contain minerals found in nearby rock.', 'Most sedimentary rocks contain a mixture of grain sizes.', 'Earth is old enough for gradual biological changes to accumulate.', 'Similar fossils are sometimes found far apart on different continents.'],
        key: 2, why: 'An ancient Earth allows time for many generations of change. The other findings can help interpret individual fossils or their distribution.'
      }]
    },
    {
      id: 'A-evolution-02', skill: 'SB6b', dok: 2,
      parts: [{
        prompt: 'A new river separates a grasshopper population for many generations. A drought later reconnects the habitat. Which observation most strongly supports the conclusion that two species formed?',
        options: ['Grasshoppers from the two sides rarely mate where they now live together, but mate readily within their own group.', 'Grasshoppers from both sides mate where they meet and regularly produce fertile young.', 'Grasshoppers from one side are larger while they eat a different food.', 'Grasshoppers from both sides use the same sunny slopes after the drought.'],
        key: 0, why: 'Low interbreeding despite contact, alongside successful mating within each group, indicates a reproductive barrier.'
      }]
    },
    {
      id: 'A-evolution-03', skill: 'SB6c', dok: 3, type: 'pair',
      stimulus: {
        caption: 'Evidence comparing coastal mammals J, K, and L',
        headers: ['Pair', 'Habit and body shape', 'Organization of inner ear bones', 'Rare inherited DNA changes shared by the pair'],
        rows: [
          ['J and K', 'Both swim and have streamlined bodies', 'Different', 1],
          ['J and L', 'One swims; one walks and digs', 'Same unusual arrangement', 8],
          ['K and L', 'One swims; one walks and digs', 'Different', 2]
        ]
      },
      parts: [
        {
          prompt: 'Which model accounts for the greatest amount of evidence?',
          options: ['J and K share the most recent ancestor, because overall body shape outweighs internal and genetic traits.', 'K and L share the most recent ancestor, because different habits favor similar DNA changes.', 'These data support all three relationships equally, because each pair shares at least one DNA change.', 'J and L share the most recent ancestor, while similar swimming environments may explain the body shapes of J and K.'],
          key: 3, why: 'The uncommon internal arrangement and multiple shared inherited changes are independent lines of evidence for J and L. Similar swimming demands can favor similar body shapes.'
        },
        {
          prompt: 'Which additional evidence would best test the proposed relationship independently of swimming shape?',
          options: ['Measurements of body outlines while all three mammals swim', 'Comparisons of several other inherited DNA regions across all three mammals', 'Additional records of the swimming depths of J and K', 'Measurements of body size in the largest animals of each type'],
          key: 1, why: 'Sampling other inherited regions tests whether the same relationship holds with additional evidence that is independent of the measured body shape.'
        }
      ]
    },
    {
      id: 'A-evolution-04', skill: 'SB6c', dok: 2,
      parts: [{
        prompt: 'A seal’s flipper and a cat’s front leg perform different jobs. Each has one upper bone, two lower bones, and several small wrist bones in the same relative order. What does the shared arrangement support?',
        options: ['Seals and cats acquired the bones independently because their limbs move in different ways.', 'Seals descended from modern cats because their flippers have more specialized functions.', 'Seals and cats inherited a similar limb pattern from a common ancestor.', 'Seals and cats independently developed the same limbs in the same habitat.'],
        key: 2, why: 'The matching arrangement is evidence that both limbs developed from an inherited structural pattern, even though they now serve different functions.'
      }]
    },
    {
      id: 'A-evolution-05', skill: 'SB6d', dok: 2,
      stimulus: {
        caption: 'A neutral allele in an island lizard population',
        headers: ['Group', 'Individuals sampled', 'Individuals carrying allele R'],
        rows: [['Mainland population before a storm', 100, 21], ['First lizards washed onto an island by the storm', 8, 5]]
      },
      parts: [{
        prompt: 'Researchers found no evidence that allele R affected which lizards reached the island. Which mechanism best explains the higher proportion of R carriers among the colonists?',
        options: ['Directional selection favored R because it helped mainland lizards survive.', 'A founder effect occurred when a small, chance group began the new population.', 'An environmental change made several colonists acquire allele R during the storm.', 'A greater mutation rate on the island had already changed the original mainland population.'],
        key: 1, why: 'The initial island population was a small chance sample. It can differ from the source population without selection favoring R.'
      }]
    },
    {
      id: 'A-evolution-06', skill: 'SB6d', dok: 2,
      parts: [{
        prompt: 'A beetle shell-color trait is inherited. After birds arrive, dark beetles survive at a higher rate than light beetles, and the survivors breed. Which outcome is expected if the difference persists for several generations?',
        options: ['Light adults develop dark shells when birds approach, removing variation within a generation.', 'A dark shell becomes less common because dark beetles rarely survive to reproduce.', 'Shell color frequencies stay the same because only adults encounter the birds.', 'The dark trait becomes more common because its carriers tend to leave more descendants.'],
        key: 3, why: 'Natural selection can increase the frequency of a heritable trait when individuals with that trait survive and reproduce more successfully.'
      }]
    },
    {
      id: 'A-evolution-07', skill: 'SB6e', dok: 3,
      stimulus: {
        caption: 'Insect-control study in two orchard populations',
        headers: ['Measurement', 'Orchard with insect control', 'Comparison orchard'],
        rows: [
          ['Adults surviving the same insecticide test before treatment began', '7%', '8%'],
          ['Adults surviving that test after four generations', '57%', '10%'],
          ['Young adults from generation-4 parents that survived a test after growing up without insecticide', '49%', '9%']
        ]
      },
      parts: [{
        prompt: 'Which explanation accounts for the initial variation, the comparison orchard, and the test of offspring?',
        options: ['Insecticide favored insects with inherited resistance already present in the orchard population.', 'All insects became resistant when exposed, and offspring needed exposure to develop the trait.', 'Both orchards experienced the same change in resistance, suggesting that treatment had no effect.', 'Chance movement of adults between the orchards produced similar resistance in both groups.'],
        key: 0, why: 'Some insects could survive before treatment. Much higher survival in the treated population and its unexposed offspring support selection for an inherited resistance trait.'
      }]
    }
  ],
  B: [
    {
      id: 'B-evolution-01', skill: 'SB6a', dok: 1,
      parts: [{
        prompt: 'Which later scientific discovery explained how traits could be passed on while still varying among relatives?',
        options: ['Undisturbed rock layers usually form in order over time.', 'Inherited information can be passed between generations in genes.', 'Environmental conditions vary across continents.', 'Minerals can replace tissues during fossilization.'],
        key: 1, why: 'An understanding of genes and inheritance supplied a mechanism for passing on variation. Natural selection can act on this inherited variation.'
      }]
    },
    {
      id: 'B-evolution-02', skill: 'SB6b', dok: 2,
      parts: [{
        prompt: 'Two groups of a songbird became isolated in separate mountain valleys. Researchers now monitor a region where both groups live. Which finding is the strongest evidence that the groups are becoming reproductively isolated?',
        options: ['Birds from both groups use high branches when predators approach.', 'Feather color differs slightly between birds from differently lit nesting sites.', 'Mixed pairs breed successfully and leave as many fertile young as other pairs.', 'Birds usually choose mates with their own group’s song even when both groups nest nearby.'],
        key: 3, why: 'Preference for mates within each group limits interbreeding even where they live together. That behavior can reduce gene flow.'
      }]
    },
    {
      id: 'B-evolution-03', skill: 'SB6c', dok: 3, type: 'dropdown',
      stimulus: {
        caption: 'Evidence comparing three reptiles P, Q, and R',
        headers: ['Pair', 'Adult appearance', 'Early jaw development', 'Rare inherited DNA changes shared by the pair'],
        rows: [
          ['P and Q', 'Both resemble twigs', 'Different patterns', 2],
          ['P and R', 'One resembles a twig; one resembles a leaf', 'Different patterns', 1],
          ['Q and R', 'One resembles a twig; one resembles a leaf', 'Same unusual pattern', 9]
        ]
      },
      parts: [
        {
          prompt: 'Which relationship accounts for both the development and DNA evidence?',
          options: ['Q and R most likely share a recent ancestor. Twig resemblance may have arisen independently in P and Q.', 'P and R most likely share a recent ancestor because similar DNA is unnecessary for related species.', 'P and Q most likely share a recent ancestor because adult camouflage always indicates ancestry.', 'The three reptiles are equally closely related because development and DNA give opposite results.'],
          key: 0, why: 'Early development and rare changes in DNA independently group Q and R. Camouflage can look similar when species face similar pressures.'
        },
        {
          prompt: 'Which result from an independent study would most strengthen that explanation over the alternative based on camouflage?',
          options: ['Measurements show P and Q both choose habitats with abundant twigs.', 'Photographs reveal more similarities between the colors of P and Q.', 'Previously unexamined parts of the skeleton show several unusual features shared by Q and R.', 'Field notes show P, Q, and R all move at similar speeds when threatened.'],
          key: 2, why: 'New skeletal characters would provide another independent source of evidence favoring Q and R over grouping on adult camouflage alone.'
        }
      ]
    },
    {
      id: 'B-evolution-04', skill: 'SB6c', dok: 2,
      parts: [{
        prompt: 'A pea tendril grasps a support, while a thistle’s sharp leaf tips discourage herbivores. Developmental images trace both structures to leaf tissue in young shoots. Which claim does the developmental evidence support?',
        options: ['Both structures independently acquired the same short-term job.', 'Both structures are modified leaves inherited from an ancestral leaf pattern.', 'Both plants share the same habitat because both have small structures.', 'Both structures are modified roots because they help plants attach to surfaces.'],
        key: 1, why: 'Development from comparable leaf tissue supports a shared ancestral structure, even though the mature structures function differently.'
      }]
    },
    {
      id: 'B-evolution-05', skill: 'SB6d', dok: 2,
      stimulus: {
        caption: 'A neutral allele in a prairie rodent population',
        headers: ['Time', 'Individuals sampled', 'Individuals carrying allele T'],
        rows: [['Before an unexpected flood', 100, 38], ['In the small group that survived the flood', 10, 2]]
      },
      parts: [{
        prompt: 'Access to high ground determined survival, and carriers and noncarriers were equally likely to occupy high ground before the flood. Which explanation best fits the change in the share of T carriers?',
        options: ['Directional selection favored T because most surviving rodents carried it.', 'Selection made individual survivors lose their copies of T when floodwaters rose.', 'The high-ground environment caused all rodents there to acquire new alleles.', 'The flood caused a population bottleneck; the survivors were a chance sample with fewer T carriers.'],
        key: 3, why: 'A severe reduction left a small, chance sample of the original population. The trait was unrelated to flood survival, so the frequency can shift through drift.'
      }]
    },
    {
      id: 'B-evolution-06', skill: 'SB6d', dok: 2,
      parts: [{
        prompt: 'Some dune plants inherit a trait that allows them to grow deeper roots. During repeated dry years, deeper-rooted plants produce more seeds than shallow-rooted plants. What change is most likely after several generations if these conditions continue?',
        options: ['The deeper-root trait becomes more frequent because its carriers produce more offspring.', 'Shallow-rooted adults change their inherited alleles when their soil dries.', 'Both traits remain equally frequent because they were both present before the drought.', 'The deeper-root trait declines because inherited traits disappear when the environment changes.'],
        key: 0, why: 'A heritable trait can increase in frequency when its carriers leave more offspring. The population changes as generations turn over.'
      }]
    },
    {
      id: 'B-evolution-07', skill: 'SB6e', dok: 3,
      stimulus: {
        caption: 'Survival data for weeds in two fields',
        headers: ['Measurement', 'Field with weed control', 'Comparison field'],
        rows: [
          ['Plants surviving the same herbicide test before treatment began', '5%', '6%'],
          ['Plants surviving that test after four generations', '46%', '8%'],
          ['Seedlings from generation-4 parents that survived a test after growing up without herbicide', '41%', '7%']
        ]
      },
      parts: [{
        prompt: 'Which explanation best accounts for the initial variation, the comparison field, and the seedling results?',
        options: ['Herbicide exposure changed every current plant equally, with little effect on which plants produced seedlings.', 'Chance spread both tolerant and susceptible plants equally between the fields, so both fields changed at the same rate.', 'The herbicide favored plants with an existing heritable resistance trait, increasing its frequency in their descendants.', 'Seedlings could survive only if they had previously experienced herbicide while growing.'],
        key: 2, why: 'Survivors existed before treatment. The increased survival in the treated field persisted among offspring raised without exposure, supporting selection on inherited variation.'
      }]
    }
  ]
};
