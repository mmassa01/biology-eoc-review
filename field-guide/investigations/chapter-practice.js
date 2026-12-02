window.EOC_CHAPTER_PRACTICE = {
  'cells/light': [
    {
      id: 'light-pond', prompt: 'A sealed chamber contains living pond plants. In bright light, CO₂ falls from 510 to 470 ppm over five minutes. The plants are also respiring. What accounts for the falling reading?',
      options: [
        'Respiration removed more CO₂ than photosynthesis released.',
        'Photosynthesis removed more CO₂ than respiration released.',
        'Photosynthesis removed the same amount of CO₂ that respiration released.',
      ],
      key: 1, why: 'The meter records the net change. Photosynthesis removes CO₂ and respiration releases it, so the drop means removal exceeded release.'
    },
    {
      id: 'light-lettuce', prompt: 'A lettuce chamber stays at 490 ppm CO₂ under a lamp. Both photosynthesis and respiration continue during the test. What does the stable concentration tell you?',
      options: [
        'The two processes removed and released CO₂ at about the same rate.',
        'Photosynthesis removed CO₂ faster than respiration released it.',
        'Respiration released CO₂ faster than photosynthesis removed it.',
      ],
      key: 0, why: 'Approximately equal removal and release can leave the measured concentration steady while both processes continue.'
    },
  ],
  'cells/bubble': [
    {
      id: 'bubble-temperature', prompt: 'A class compares enzyme activity after one sample is preheated and another is left at room temperature. They start the cooled, preheated sample with 2 mL of substrate and the room-temperature sample with 5 mL. How can they isolate the effect of preheating?',
      options: [
        'Preheat both samples and use 5 mL of substrate in each.',
        'Keep the substrate volumes and add a third sample with 7 mL.',
        'Keep the two heating treatments and use the same substrate volume.',
      ],
      key: 2, why: 'Vary preheating alone. Matching the substrate volume prevents that second difference from influencing the activity comparison.'
    },
    {
      id: 'bubble-timer', prompt: 'A team tests how acidity affects an enzyme. The acid sample reacts for 40 seconds, while the neutral sample reacts for 20 seconds. The team measures the amount of product at the end. Which change gives the fairest comparison?',
      options: [
        'Use the same acidity in both samples and keep the two reaction times.',
        'Keep the two acidity levels and measure both at the same elapsed time.',
        'Keep the current reaction times and repeat each condition three times.',
      ],
      key: 1, why: 'Match reaction time so product amounts can be compared at the same point. Repeating the test would not fix a consistent timing difference.'
    },
  ],
  'cells/division': [
    {
      id: 'division-fish', prompt: 'A fish has 16 chromosomes in a typical fin cell. In the model, healing uses mitosis and making sperm uses meiosis. What chromosome counts should the model show in a new fin cell and a sperm cell?',
      options: [
        'New fin cell: 16. Sperm cell: 8.',
        'New fin cell: 8. Sperm cell: 16.',
        'New fin cell: 16. Sperm cell: 16.',
      ],
      key: 0, why: 'Mitosis keeps the chromosome count at 16 in the new fin cell. Meiosis makes gametes with half the starting count, or 8.'
    },
    {
      id: 'division-frog', prompt: 'In a frog model, a sperm with 10 chromosomes combines with an egg with 10 chromosomes. The fertilized egg divides by mitosis to make its first two body cells. How many chromosomes should be in each new cell?',
      options: ['10 per cell', '40 per cell', '20 per cell'],
      key: 2, why: 'Fertilization combines the two sets to make 20 chromosomes. Mitosis maintains that count in each new cell.'
    },
  ],
  'genetics/meiosis': [
    {
      id: 'meiosis-tomato', prompt: 'A tomato plant has genotype AaBB for two genes on different chromosomes. Which pair lists all allele combinations the plant can contribute in single gametes?',
      options: [
        'AB and Ab',
        'AB and aB',
        'Aa and BB',
      ],
      key: 1, why: 'Each gamete gets A or a and one B. This parent has no b allele to pass, so the possible combinations are AB and aB.'
    },
    {
      id: 'meiosis-squash', prompt: 'A squash plant is MmPp. Its two genes assort independently. One of its gametes is mP. Could a different gamete from the same plant carry Mp?',
      options: [
        'Yes. M is one allele of the first gene and p is one allele of the second.',
        'No. Once one gamete receives mP, the plant only produces mP gametes.',
        'No. A gamete that receives M must receive the matching uppercase allele P.',
      ],
      key: 0, why: 'Each gamete gets one allele for each gene. Independent assortment allows M with either P or p.'
    },
  ],
  'genetics/gene': [
    {
      id: 'gene-grass', prompt: 'A grass DNA change alters one mRNA codon from CAA to CAG. Both codons specify glutamine. What does this evidence show about the amino acid at that spot?',
      options: [
        'Translation stops early because the codon changed from CAA to CAG.',
        'Glutamine is removed from the protein because the mRNA codon changed.',
        'Glutamine is still added at that position after the codon change.',
      ],
      key: 2, why: 'Two different codons can specify the same amino acid. Here the codon changes and the amino acid at that position stays the same.'
    },
    {
      id: 'gene-bean', prompt: 'A bean cell has a verified mRNA change from GAA, a codon for glutamate, to GUA, a codon for valine. No other protein or trait measurements were made. What conclusion can you draw?',
      options: [
        'One glutamate is replaced by valine. The data do not show the effect on the trait.',
        'One valine is replaced by glutamate. The data do not show the effect on the trait.',
        'One glutamate is replaced by valine, which proves the plant will grow more slowly.',
      ],
      key: 0, why: 'Follow the original and changed codons in order. They support an amino acid substitution. A growth effect would require additional evidence.'
    },
  ],
  'genetics/decisions': [
    {
      id: 'decisions-beans', prompt: 'In a greenhouse, bean plants with a DNA marker grew taller after a short dry spell. A grower wants to know if the marker predicts a better harvest during drought. Which study directly answers that question?',
      options: [
        'Compare plant height in watered pots for both marker groups over one week.',
        'Compare harvested bean mass for both marker groups across matched dry plots.',
        'Compare marker-positive plants across dry farms and record their leaf color.',
      ],
      key: 1, why: 'Harvested bean mass measures the grower’s outcome. Matched plots with both groups test whether the marker predicts that outcome under drought.'
    },
    {
      id: 'decisions-squash', prompt: 'A field station finds that squash with marker H produces fruit earlier in one plot. The station wants to recommend the marker for two different soil types. What follow-up yields the strongest evidence?',
      options: [
        'Raise H plants in sand and plants without H in clay, then record fruiting dates.',
        'Count plants with marker H at sites with sandy soil and sites with clay soil.',
        'Compare fruiting dates for plants with and without H within each soil type.',
      ],
      key: 2, why: 'Compare both marker groups in each soil. Planting the two groups in different soils would make it hard to separate soil effects from the marker’s predictive value.'
    },
  ],
  'classification/wingprint': [
    {
      id: 'wingprint-vertebrates', prompt: 'In a simplified tree, trout, salamanders, robins, and rabbits all have backbones. Salamanders, robins, and rabbits all have four limbs. Only robins and rabbits have an amnion. Each trait evolved once in this model. Which pair has the most recent common ancestor?',
      options: [
        'Trout and salamanders, because they have backbones.',
        'Robins and rabbits, because they share an amnion.',
        'Salamanders and rabbits, because they share four limbs.',
      ],
      key: 1, why: 'The backbone and four-limb traits define larger groups. The shared amnion defines the smaller branch containing just robins and rabbits.'
    },
    {
      id: 'wingprint-mollusks', prompt: 'A simplified tree includes a sponge, a snail, a clam, and a scallop. Among these animals, the snail, clam, and scallop share a mantle. Only the clam and scallop have a shell with two hinged valves. The scallop alone has eyes along its mantle. Each trait is modeled as arising once. Which feature marks the branch shared by clam and scallop?',
      options: [
        'The mantle, because it also occurs in the snail.',
        'Eyes along the mantle, because they occur only in the scallop.',
        'Two hinged shell valves, because both have that feature.',
      ],
      key: 2, why: 'The mantle marks a broader group and mantle eyes mark just the scallop here. Two hinged valves mark the branch common to clam and scallop.'
    },
  ],
  'classification/microscope': [
    {
      id: 'microscope-algae', prompt: 'Two pond samples contain cells with nuclei. One also has chloroplasts. Its chloroplast DNA resembles cyanobacterial DNA more closely than it resembles the DNA in that cell’s nucleus. Which interpretation fits both observations?',
      options: [
        'Both samples have eukaryotic cells. The chloroplast DNA supports bacterial ancestry of the organelle.',
        'Both samples are bacteria. Chloroplast DNA takes precedence over the presence of nuclei.',
        'One sample is a virus. A cell needs both a nucleus and chloroplasts to be a eukaryote.',
      ],
      key: 0, why: 'Nuclei place the cells in Eukarya. The DNA comparison concerns the origin of one organelle inside a cell.'
    },
    {
      id: 'microscope-microbes', prompt: 'Sample R contains a single-celled organism. It has a nucleus and mitochondria but no cell wall. Sample S contains a cell with a nucleus, mitochondria, and a chitin wall. In both, DNA in the mitochondria resembles bacterial DNA more than DNA from the nucleus. What is supported?',
      options: [
        'R is a virus and S is a bacterium, based on the walls and mitochondrial DNA.',
        'R and S are bacteria, because the mitochondrial DNA makes the nuclei irrelevant.',
        'Both are eukaryotes, and the DNA comparison supports a bacterial origin for mitochondria.',
      ],
      key: 2, why: 'Both organisms have nuclei. Evidence about where mitochondria originated does not reclassify the organisms that contain them.'
    },
  ],
  'ecology/runoff': [
    {
      id: 'runoff-parking', prompt: 'A school’s gravel strip traps most sediment from ordinary parking-lot runoff. During short downpours, muddy water overtops it. The school proposes a wider strip. Which trial would best test whether the wider strip fixes the problem?',
      options: [
        'Give the wider strip several short, heavy flows and measure how wet the gravel becomes.',
        'Give both strips matched downpour flows and measure overflow and downstream sediment.',
        'Give both strips gentle flows and compare sediment collected at the outlets.',
      ],
      key: 1, why: 'Retest with the heavy flows that exposed the problem. Measuring overflow and sediment checks both how the design fails and what reaches the outlet.'
    },
    {
      id: 'runoff-field', prompt: 'A farm’s filter strip reduces phosphorus during moderate runoff. It fails after high-flow storms because water cuts a channel through the strip. A second design adds a barrier to spread the water. Which evidence would support choosing the revision?',
      options: [
        'In matched high-flow trials, the revision has less channel flow and less outlet phosphorus.',
        'In matched low-flow trials, the revision has less channel flow and less outlet phosphorus.',
        'In one high-flow trial, the revision produces clearer water without measuring phosphorus.',
      ],
      key: 0, why: 'Compare the designs under the conditions that caused the failure and measure phosphorus directly. Clarity by itself cannot verify the phosphorus result.'
    },
  ],
  'ecology/food-web': [
    {
      id: 'foodweb-cold', prompt: 'A creek model compares two temperatures. After a week, mayfly survival is 17 out of 20 in the cool treatment and 8 out of 20 in the warm treatment. Algae stay abundant in both. Young trout feed mainly on the mayflies. Which prediction is supported?',
      options: [
        'Young trout have similar prey supplies because algae stay abundant in both treatments.',
        'Young trout will lose exactly nine individuals in the warmer treatment because nine fewer mayflies survive.',
        'Young trout may find fewer prey in warmer water because fewer mayflies survived there.',
      ],
      key: 2, why: 'Follow the feeding link from mayflies to trout. The model supports a prey-supply prediction. It does not directly measure how many trout survive.'
    },
    {
      id: 'foodweb-sedge', prompt: 'In a wet-meadow model, drying reduces survival of a small snail from 18 out of 20 to 6 out of 20. Sedge abundance stays similar in both treatments. The model bird eats mostly these snails. Which prediction best uses the results?',
      options: [
        'Birds may find fewer snails in the dry area even though sedge abundance stays similar.',
        'Birds may find equal numbers of snails because sedge abundance stays similar.',
        'The bird population will fall by the same fraction as the snail survival count.',
      ],
      key: 0, why: 'The relevant food source is the snail. The data support a change in prey availability, but the bird population response has not been measured.'
    },
  ],
  'evolution/chance': [
    {
      id: 'chance-flood', prompt: 'A flash flood randomly removes most of a small beetle population. Immediately after the flood, 6 of 8 survivors are spotted, compared with about 3 in 10 beetles before the flood. Spotting did not affect survival. What best explains this shift?',
      options: [
        'The higher frequency shows that spotted beetles produced more offspring after the flood.',
        'The few random survivors had a different trait frequency from the original population.',
        'The flood caused survivors to inherit spotting from the beetles that washed away.',
      ],
      key: 1, why: 'A random event left a small sample with a different trait frequency. This is genetic drift through a population bottleneck.'
    },
    {
      id: 'chance-raft', prompt: 'A raft accidentally carries eight seeds from a coastal population to a new beach. By chance, seven carry a stripe allele that occurs in half the source seeds. Researchers test the seeds before they germinate. What explains the difference?',
      options: [
        'Natural selection on the new beach caused the allele to become more frequent across several generations.',
        'The new beach caused individual seeds to develop the stripe allele when the raft arrived.',
        'The eight colonists were a small chance sample with a different allele frequency.',
      ],
      key: 2, why: 'The difference was present in the founding sample before any seeds germinated. A chance shift in trait frequency at founding is a form of genetic drift.'
    },
  ],
  'evolution/fossils': [
    {
      id: 'fossils-birds', prompt: 'A dated fossil of a small nonbird dinosaur has both feathers and a wishbone. DNA comparisons among living species place birds closer to crocodilians than to lizards. Which claim respects both lines of evidence?',
      options: [
        'The fossil shows some bird features existed in dinosaurs, and the DNA supports the closer living relationship between birds and crocodilians.',
        'The feathers identify this fossil as the direct ancestor of all living birds, and the DNA proves the date the first bird appeared.',
        'The wishbone places birds outside reptiles, and the DNA shows the resemblance to crocodilians is entirely due to habitat.',
      ],
      key: 0, why: 'Fossils reveal which structures existed in the past. Living DNA helps resolve relationships among living groups. Neither measurement here establishes a direct ancestor.'
    },
    {
      id: 'fossils-horses', prompt: 'A dated mammal fossil has a distinctive tooth shape seen in living horses. DNA comparisons group living horses with tapirs more closely than with deer. Which statement uses the evidence appropriately?',
      options: [
        'The tooth shape places horses and deer together, and the DNA dates when that tooth shape first appeared.',
        'The fossil documents an older occurrence of the tooth shape, and the DNA supports a closer horse and tapir relationship than horse and deer.',
        'The fossil identifies the exact ancestor of living horses, and the DNA proves tapirs descend from the fossil individual as well.',
      ],
      key: 1, why: 'The dated specimen documents when the trait was present. Living DNA supports the relative closeness of living branches. A shared fossil trait alone cannot identify a direct ancestor.'
    },
  ],
  'evolution/speciation': [
    {
      id: 'speciation-frogs', prompt: 'Two frog populations look similar and live in the same pond. One breeds in March and the other in June. Observers follow both groups for three years and see no overlap in mating activity. What does this evidence support?',
      options: [
        'Living in the same pond means genes must regularly move between the two populations.',
        'Similar appearance proves that breeding time has no effect on gene flow.',
        'Their different breeding times can limit gene flow even when they share a pond.',
      ],
      key: 2, why: 'Individuals that breed at different times have fewer opportunities to mate. Sharing a habitat or a similar appearance does not settle whether the populations exchange genes.'
    },
    {
      id: 'speciation-crickets', prompt: 'Two cricket populations produce different songs. Where their ranges meet, mixed pairs mate and their offspring survive and produce young. What conclusion is best supported?',
      options: [
        'The song difference has not prevented gene flow where the populations meet.',
        'The song difference completely blocks mating where the populations meet.',
        'The song difference will disappear after one mixed generation in every population.',
      ],
      key: 0, why: 'Mixed pairs produced fertile offspring, so alleles can pass between populations. The observations do not show that the populations will become identical.'
    },
  ],
  'evolution/resistance': [
    {
      id: 'resistance-dry', prompt: 'In two model plant populations, 10% of the plants begin with an inherited waxy-leaf trait. During repeated droughts, waxy plants leave more seeds, and the trait reaches 45%. In a watered comparison, it stays near 10%. What interpretation fits?',
      options: [
        'Drought gave each individual an inherited waxy-leaf trait when it needed it.',
        'Drought favored plants with the preexisting trait, changing its population frequency.',
        'The equal starting frequencies mean drought could not change reproductive success.',
      ],
      key: 1, why: 'The inherited trait was already present. Greater reproductive success under drought can make it more common in later generations.'
    },
    {
      id: 'resistance-sand', prompt: 'Researchers model a light-colored inherited trait in a mouse population on pale sand. The trait begins at 20% in both enclosures. In the enclosure with predators, light mice leave more offspring and the trait reaches 36%. In the other, it stays near 20%. What do these data support?',
      options: [
        'The presence of predators caused surviving dark mice to become genetically light.',
        'The trait-frequency difference was already present when the trial began.',
        'Differences in reproduction under predation increased the frequency of an existing trait.',
      ],
      key: 2, why: 'Both groups started at the same frequency. The trait increased in the group where light mice left more offspring, consistent with natural selection.'
    },
  ],
};
