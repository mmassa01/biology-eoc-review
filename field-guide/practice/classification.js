(window.EOC_PRACTICE_BANK ??= {}).classification = {
  A: [
    {
      id:'A-classification-01', skill:'SB4a', dok:2,
      stimulus:{
        caption:'Observations of three multicellular specimens',
        headers:['Specimen','Cell covering','How it takes in nutrients'],
        rows:[
          ['P','Chitin cell walls','Releases enzymes onto its food and absorbs dissolved products'],
          ['Q','Cellulose cell walls','Makes sugars in cells that contain chloroplasts'],
          ['R','Cell membranes without cell walls','Takes pieces of food into its body and digests them'],
        ],
      },
      parts:[{
        prompt:'Which claim uses both observations about specimen P?',
        options:[
          'P belongs with plants because it breaks down food outside its cells and also has a cell wall.',
          'P belongs with animals because it takes in food made by other organisms and also has a cell wall.',
          'P belongs with fungi because its chitin walls occur with external digestion and absorption.',
          'P belongs with plants because absorption of dissolved nutrients supplies the sugars it would make with chloroplasts.',
        ],
        key:2,
        why:'Chitin walls and digestion outside the body followed by absorption are consistent with a fungal body plan.',
      }],
    },
    {
      id:'A-classification-02', skill:'SB4b', dok:2,
      stimulus:{
        caption:'Branching model for four vertebrate groups',
        tree:['Shark','Salamander','Bat','Whale'],
        headers:['Branch point','Lineages that split at this point'],
        rows:[
          ['1, oldest','Shark lineage and the lineage leading to salamanders, bats, and whales'],
          ['2','Salamander lineage and the lineage leading to the two mammals'],
          ['3, newest','Bat lineage and whale lineage'],
        ],
      },
      parts:[{
        prompt:'Based on the model, which comparison is supported?',
        options:[
          'Whales share a more recent common ancestor with bats than with sharks.',
          'Whales share a more recent common ancestor with sharks than with bats.',
          'The living salamander lineage is the direct ancestor of both mammal groups.',
          'Salamanders are closer to bats than to whales because bats live on land.',
        ],
        key:0,
        why:'The bat and whale lineages meet at branch point 3. The whale and shark lineages meet at the older branch point 1.',
      }],
    },
    {
      id:'A-classification-03', skill:'SB4c', dok:2,
      stimulus:{
        caption:'Observations of a cell and a virus particle',
        headers:['Observation','Cell','Particle'],
        rows:[
          ['Contains genetic material','Yes','Yes'],
          ['Contains ribosomes','Yes','No'],
          ['Produces proteins using its own ribosomes','Yes','No'],
        ],
      },
      parts:[{
        prompt:'Which conclusion accounts for a similarity and a difference in the table?',
        options:[
          'Only the cell stores instructions, because instructions can exist only where proteins are made.',
          'Both samples can make proteins independently because both contain instructions for proteins.',
          'The lack of ribosomes shows the particle relies on its own stored proteins to make new proteins.',
          'Both samples contain genetic information, but the particle needs a host cell’s machinery to make its proteins.',
        ],
        key:3,
        why:'A virus can carry genetic instructions without having its own ribosomes. It relies on host machinery to translate those instructions.',
      }],
    },
    {
      id:'A-classification-04', skill:'SB4b', dok:3, type:'pair',
      stimulus:{
        caption:'Evidence used to evaluate two trees for newly catalogued arthropods',
        headers:['Species','Habitat','Wide digging appendages','Inherited DNA marker 1','Inherited DNA marker 2'],
        rows:[
          ['R, outgroup','Dry rocks','No','Absent','Absent'],
          ['S','Sandy burrows','Yes','Present','Present'],
          ['T','Sandy burrows','Yes','Absent','Absent'],
          ['U','Under tree bark','No','Present','Present'],
        ],
      },
      parts:[
        {
          prompt:'Part A. One tree groups S with T. The other groups S with U. Which argument makes the strongest use of the evidence?',
          options:[
            'Group S with T because the shared habitat and digging structures provide two unrelated lines of inheritance evidence.',
            'Group S with U because their inherited markers agree, while digging appendages may have evolved in response to similar conditions.',
            'Group S with T because a feature used for digging is more likely to show ancestry than inherited DNA markers.',
            'Group S with U because species living in different habitats are unlikely to have traits that evolved independently.',
          ],
          key:1,
          why:'Both inherited markers link S and U to a branch separate from the outgroup. Burrowing can favor similar appendages in separate lineages.',
        },
        {
          prompt:'Part B. Which additional result would most strongly challenge a tree that groups S with U?',
          options:[
            'Field video shows that only S and T use their front appendages to move sand out of the way.',
            'Additional specimens of S and T share more habitat features than the original samples did.',
            'Multiple other DNA regions consistently place S and T together, with U joining at an older branch.',
            'A closer view shows that U can use its narrower appendages to grip bark during movement.',
          ],
          key:2,
          why:'Consistent results from other DNA regions would provide independent evidence for a different branching pattern.',
        },
      ],
    },
    {
      id:'A-classification-05', skill:'SB4a', dok:2,
      parts:[{
        prompt:'A student argues that chloroplasts descend from bacteria that lived inside an ancestral cell. Which observation gives the most direct support for that explanation?',
        options:[
          'Chloroplast activity depends on the amount of light that reaches a leaf.',
          'Chloroplasts are especially abundant in cells near a leaf’s upper surface.',
          'Several chloroplast genes are more similar to genes of photosynthetic bacteria than to genes in the host nucleus.',
          'Chloroplasts can make sugars that other parts of a plant use for growth.',
        ],
        key:2,
        why:'The relationship between chloroplast genes and bacterial genes is evidence of ancestry. The other observations describe the modern function or location of chloroplasts.',
      }],
    },
  ],
  B: [
    {
      id:'B-classification-01', skill:'SB4a', dok:2,
      stimulus:{
        caption:'Cell structure and DNA comparisons for an unknown organism',
        headers:['Sample','Membrane-bound nucleus','Differences from the unknown in the same conserved gene'],
        rows:[
          ['Unknown','Absent','0'],
          ['Bacterial reference','Absent','19'],
          ['Archaeal reference','Absent','3'],
          ['Eukaryotic reference','Present','24'],
        ],
      },
      parts:[{
        prompt:'Which classification is best supported by the combined observations?',
        options:[
          'The unknown is most consistent with Archaea. It lacks a nucleus and its gene is closest to the archaeal reference.',
          'The unknown is most consistent with Bacteria. Bacteria and the unknown both lack a nucleus, so other evidence cannot change the grouping.',
          'The unknown is most consistent with Eukarya. It shares part of the gene with the eukaryotic sample, so it likely has a nucleus.',
          'The unknown fits Bacteria and Archaea equally well. These reference groups differ only in whether a nucleus is present.',
        ],
        key:0,
        why:'A missing nucleus fits both Bacteria and Archaea. The gene comparison favors the archaeal reference within this sample.',
      }],
    },
    {
      id:'B-classification-02', skill:'SB4b', dok:2,
      stimulus:{
        caption:'Branching model for four plant groups',
        tree:['Liverwort','Club moss','Ginkgo','Magnolia'],
        headers:['Branch point','Lineages that split at this point'],
        rows:[
          ['1, oldest','Liverwort lineage and the lineage leading to the three vascular plant groups'],
          ['2','Club moss lineage and the lineage leading to the two seed plant groups'],
          ['3, newest','Ginkgo lineage and magnolia lineage'],
        ],
      },
      parts:[{
        prompt:'Which interpretation follows from the location of the branch points?',
        options:[
          'Ginkgo shares a closer ancestor with club moss because both reproduce without flowers.',
          'Magnolia and club moss share their newest ancestor at branch point 3.',
          'Ginkgo and magnolia share a more recent common ancestor than magnolia and club moss do.',
          'Club moss must be the direct ancestor of ginkgo because its branch split earlier.',
        ],
        key:2,
        why:'Ginkgo and magnolia meet at point 3, which is more recent than point 2, where magnolia and club moss meet.',
      }],
    },
    {
      id:'B-classification-03', skill:'SB4c', dok:2,
      stimulus:{
        caption:'Records for a bacterium and a virus in a reference collection',
        headers:['Feature','Bacterium','Virus'],
        rows:[
          ['Genetic material protected inside sample','Present','Present'],
          ['Uses its own enzymes to release usable energy from nutrients','Yes','No'],
          ['Can reproduce using its own cellular machinery','Yes when conditions support growth','No'],
        ],
      },
      parts:[{
        prompt:'Which comparison is best supported by the collection records?',
        options:[
          'The two samples reproduce in the same way because both contain genetic information.',
          'Both samples carry genetic information, but only the bacterium has its own metabolism and cellular machinery for reproduction.',
          'The virus cannot contain genetic information unless it is actively releasing energy from nutrients.',
          'The bacterium depends on a host’s cellular machinery to reproduce because it needs nutrients from its surroundings.',
        ],
        key:1,
        why:'Both contain genetic material. The bacterium uses its own cellular systems, whereas the virus depends on a host’s systems to make new particles.',
      }],
    },
    {
      id:'B-classification-04', skill:'SB4b', dok:3, type:'pair',
      stimulus:{
        caption:'Evidence used to compare two trees for three island bird species',
        headers:['Comparison','Pattern observed'],
        rows:[
          ['Feeding and bill shape','M and N have deep bills and eat hard seeds. P has a narrow bill and eats insects.'],
          ['DNA from several regions unrelated to feeding','M and P repeatedly group together. N joins at an older branch.'],
          ['Skull structure away from the bill','M and P share a small, inherited bone projection absent in N.'],
        ],
      },
      parts:[
        {
          prompt:'Part A. One tree groups M with N and another groups M with P. Which argument best reconciles the conflicting evidence?',
          options:[
            'Group M with N because a shared feeding behavior provides evidence that is independent of bill shape.',
            'Group M with N because skull features away from the bill are less useful for grouping species than traits used daily.',
            'Group M with P because species that eat different food cannot independently evolve any shared traits.',
            'Group M with P because independent DNA and skull evidence agree. Similar diets may explain why M and N have similar bills.',
          ],
          key:3,
          why:'Two types of evidence unrelated to feeding favor M and P. A similar feeding niche could separately favor deeper bills in M and N.',
        },
        {
          prompt:'Part B. Which new finding would best test the explanation that deep bills arose independently in M and N?',
          options:[
            'Dated ancestors in each lineage had narrow bills, and deep bills appear in both lineages only after the branches separated.',
            'Dated ancestors of M and N shared a bone projection at the back of the skull before either lineage occupied these islands.',
            'Measurements show that deep-billed birds in both species can break most of the same seeds.',
            'DNA found in modern samples suggests that M and N share some genes involved in forming a bill.',
          ],
          key:0,
          why:'If both lineages had narrow bills after separating, a later appearance of deep bills in each lineage supports two independent origins.',
        },
      ],
    },
    {
      id:'B-classification-05', skill:'SB4a', dok:2,
      parts:[{
        prompt:'Two students compare models for the origin of mitochondria. One proposes that ancestral cells formed mitochondria from their own membranes. The other proposes that mitochondria descend from bacteria that remained inside the cells. Which finding better supports a bacterial origin?',
        options:[
          'Mitochondria have internal membranes folded into a large surface area.',
          'Mitochondrial ribosomes share key features with bacterial ribosomes and differ from the ribosomes in host cytoplasm.',
          'Mitochondria supply energy to host cells that perform demanding tasks.',
          'Cells in different organs of one organism can contain different numbers of mitochondria.',
        ],
        key:1,
        why:'Mitochondria have their own ribosomes. Bacterial features in those ribosomes support a link to a bacterial ancestor.',
      }],
    },
  ],
};
