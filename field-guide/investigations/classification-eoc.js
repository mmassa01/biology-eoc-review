window.EOC_CHAPTERS ??= {};
window.EOC_CHAPTERS.classification = [
  {
    id: 'wingprint',
    title: 'The Wingprint Mystery',
    question: 'Which insects belong on the closest branches of the museum’s tree?',
    standards: ['SB4b'],
    opening: 'The museum has a photo of a monarch and a bumblebee visiting flowers. Compare archived views of four specimens before you place them on the tree.',
    film: {
      text: 'A monarch and a bumblebee both visit flowers. That tells us something about what they do. For the museum’s tree, we need clues they inherited. Compare the same part of every wing and record what you can actually see.',
      visual: 'monarch',
      description: 'A worked scan compares the same upper-wing region in two practice images. A 1× image leaves one covering unresolved. Matching both scans at 40× lets the viewer distinguish details that were hidden before.'
    },
    lab: {
      directions: 'Open each scan plan and compare its readings. Keep the same wing region in view. Use a matched scan for the checkpoint and treat unresolved details as missing information.',
      headers: ['Specimen', 'View', 'Pairs of flight wings', 'Wing surface'],
      runs: [
        {
          id: 'uneven',
          label: 'Inspect mixed magnifications',
          rows: [
            ['Monarch', '40×', '2', 'Overlapping scales present'],
            ['Painted lady', '40×', '2', 'Overlapping scales present'],
            ['Bumblebee', '1×', '2', 'Detail unresolved'],
            ['Housefly', '1×', '1', 'Detail unresolved']
          ],
          note: 'Only the first two surface readings are resolved. An unresolved reading gives you no information about whether the other specimen has scales.'
        },
        {
          id: 'matched',
          label: 'Scan all four at 40×',
          rows: [
            ['Monarch', '40×', '2', 'Overlapping scales present'],
            ['Painted lady', '40×', '2', 'Overlapping scales present'],
            ['Bumblebee', '40×', '2', 'No overlapping scale cover'],
            ['Housefly', '40×', '1', 'No overlapping scale cover']
          ],
          note: 'The same magnification and wing region make the surface readings comparable. Under the simplified tree model, use the shared inherited trait that separates a pair from the other specimens.'
        }
      ]
    },
    checkpoint: {
      claim: {
        question: 'Based on your matched scans, which relationship best fits the observed traits in this specimen set?',
        options: [
          {label: 'The monarch and bumblebee share the newest branch point because both visit flowers.', hint: 'Flower visits describe behavior. Which pair shares the same inherited wing surface in the matched view?'},
          {label: 'The monarch and painted lady share the newest branch point.', hint: ''},
          {label: 'The housefly and bumblebee share the newest branch point because both lack overlapping scales.', hint: 'In this comparison, three insects share two wing pairs. Look for an inherited trait present in only two of those specimens.'},
          {label: 'The painted lady descended from the living monarch.', hint: 'Both specimens are living tips of the tree. A branch point represents their common ancestor.'}
        ],
        answer: 1
      },
      evidence: {
        question: 'Which notebook entry best supports your choice of the newest shared branch?',
        options: [
          {label: 'At 40×, the monarch and painted lady both have overlapping wing scales. At the same magnification, the other two lack that covering.', hint: ''},
          {label: 'In the mixed scan, the two butterflies have overlapping scales. At 1×, the bumblebee and housefly wing surfaces are unresolved.', hint: 'The unresolved readings leave those two surfaces unknown. The claim needs comparable observations from all four specimens.'},
          {label: 'At 40×, the monarch, painted lady, and bumblebee each have two flight-wing pairs. Only the housefly has one flight-wing pair.', hint: 'Wing-pair count groups three specimens here. Find the feature that narrows the grouping to two.'},
          {label: 'The monarch and bumblebee were both seen near flowers. At 40×, both specimens also had two pairs of flight wings.', hint: 'The field observation shows shared behavior. An inherited feature recorded in the matched scan is stronger evidence for this branch.'}
        ],
        answer: 0
      }
    },
    transfer: {
      question: 'A museum now compares moss, fern, spruce, and sunflower. Moss has neither vascular tissue nor seeds. Fern has vascular tissue and no seeds. Spruce and sunflower have vascular tissue and seeds. Only sunflower has flowers. If each trait arose once in this model, which pair shares the newest branch point?',
      options: [
        {label: 'Moss and fern, because neither makes seeds.', hint: 'Check the pattern inside the vascular group. Which two share another inherited trait within that group?'},
        {label: 'Fern and spruce, because both have vascular tissue.', hint: 'Sunflower also has vascular tissue. Look for a second shared trait that narrows the grouping.'},
        {label: 'Spruce and sunflower, because both have seeds.', hint: ''},
        {label: 'Fern and sunflower, because they both lack cones.', hint: 'Cone absence is not the shared inherited feature in the given table. The seed row gives the stronger grouping here.'}
      ],
      answer: 2,
      takeaway: 'Vascular tissue groups fern, spruce, and sunflower. Seeds identify the more recent shared branch for spruce and sunflower within that group.'
    },
    sources: [
      {title: 'Georgia Biology Standards of Excellence, SB4b', url: 'https://resources.finalsite.net/images/v1750856683/fultonschoolsorg/w7k4nnggnqahkphkih69/GeorgiaStandardsofExcellenceBiology.pdf#page=3'},
      {title: 'Smithsonian National Museum of Natural History, Butterflies and Beyond', url: 'https://naturalhistory.si.edu/education/teaching-resources/life-science/butterflies-and-beyond'},
      {title: 'University of Illinois Institute for Genomic Biology, Wings of Things', url: 'https://www.igb.illinois.edu/sites/default/files/uploads/Wings%20of%20Things.pdf'}
    ]
  },
  {
    id: 'microscope',
    title: 'Under the Lens',
    question: 'Which records identify a bacterium, an archaeon, a eukaryote, and a virus?',
    standards: ['SB4a', 'SB4c'],
    opening: 'You’re checking four mislabeled records for a microscope exhibit. Compare what the images reveal with what the archived evidence adds. These four records are simulated.',
    film: {
      text: 'Under the microscope, a single cell can look like a tiny machine. This green swimmer is Euglena, a real example of a eukaryote. Your four exhibit specimens are different. Start with the images, then compare the archived evidence. A missing detail in a blurry view leaves a question open.',
      visual: 'microscope',
      description: 'Real light-microscope footage follows a green Euglena cell. Four anonymous models then show why a first image offers limited evidence. The archived records add structures, reference matches and evidence of how copies arise.'
    },
    lab: {
      directions: 'Review the first view of each sample. Next, open the archived records and use the same specimen letters to match the evidence. Compare structures, reference matches, and how copies arise before you choose the labels.',
      headers: ['Specimen', 'Nucleus', 'Ribosomes', 'Other evidence'],
      runs: [
        {
          id: 'first-look',
          label: 'Inspect the first images',
          rows: [
            ['A', 'Unresolved', 'Unresolved', 'Small, rounded image'],
            ['B', 'Unresolved', 'Unresolved', 'Small, rounded image'],
            ['C', 'Present', 'Unresolved', 'Green structures inside the cell'],
            ['D', 'Unresolved', 'Unresolved', 'Below the resolution of this view']
          ],
          note: 'A visible nucleus helps identify C. The first images leave A, B, and D unresolved. Size and shape alone are weak evidence here.'
        },
        {
          id: 'full-record',
          label: 'Open the complete records',
          rows: [
            ['A', 'Absent', 'Present', 'A cellular ribosomal RNA marker matches the Bacteria reference. Cells divide under suitable conditions.'],
            ['B', 'Absent', 'Present', 'A cellular ribosomal RNA marker matches the Archaea reference. Cells divide under suitable conditions.'],
            ['C', 'Present', 'Present', 'The cell has chloroplasts. The exhibit’s archived comparison links the chloroplasts’ own DNA to photosynthetic bacteria.'],
            ['D', 'No cell', 'Absent', 'Genetic material is inside a protein coat. The archived observation shows new particles were made only using living host cells.']
          ],
          note: 'A and B both lack a nucleus, so use their distinct reference matches. C’s nucleus classifies the whole cell. Its chloroplast DNA is a separate clue about the ancestry of the organelle.'
        }
      ]
    },
    checkpoint: {
      claim: {
        question: 'Which set of labels fits the complete records for A, B, C, and D?',
        options: [
          {label: 'A Archaea, B Bacteria, C Eukarya, D virus', hint: 'A and B have the same nucleus and ribosome readings. Read their named ribosomal RNA reference matches to distinguish them.'},
          {label: 'A Bacteria, B Archaea, C Bacteria, D virus', hint: 'The DNA comparison concerns the chloroplast inside C. Use the nucleus to classify the whole cell.'},
          {label: 'A Bacteria, B Archaea, C Eukarya, D virus', hint: ''},
          {label: 'A Bacteria, B Archaea, C Eukarya, D Bacteria', hint: 'D has genetic material, which occurs in cells and viruses. Check for its own ribosomes and read how it makes copies.'}
        ],
        answer: 2
      },
      evidence: {
        question: 'Which two observations together most directly support the classification of D and explain why it differs from A and B?',
        options: [
          {label: 'D was too small to resolve in the first view, and the complete record shows genetic material inside it.', hint: 'Small cells also carry genetic material. Use a structure and a process that separate D in the complete records.'},
          {label: 'D has no ribosomes and new particles appear only when it uses a living host cell.', hint: ''},
          {label: 'D has genetic material but no nucleus, and the same two features apply to specimens A and B.', hint: 'A and B also lack nuclei and have genetic material. Find a difference involving cellular machinery and how copies arise.'},
          {label: 'D has a protein coat around its genetic material, and its appearance differs from the green cell in C.', hint: 'A coat is a clue. Compare what D can do with its own machinery and whether it relies on a living cell to make copies.'}
        ],
        answer: 1
      }
    },
    transfer: {
      question: 'A new exhibit compares an onion root cell, a yeast cell, and a muscle cell. All three have nuclei and mitochondria. Yeast has a chitin wall, onion has a cellulose wall, and the muscle cell lacks a wall. A comparison finds that the mitochondrial DNA in all three is more similar to bacterial DNA than to DNA in their nuclei. Which claim fits the evidence?',
      options: [
        {label: 'Yeast and onion are bacteria because both have cell walls.', hint: 'Look at the nuclei and the wall materials together. Cell walls appear in several groups.'},
        {label: 'All three are eukaryotic, and the DNA comparison supports bacterial ancestry of their mitochondria.', hint: ''},
        {label: 'The muscle cell is a virus because it lacks a cell wall.', hint: 'A muscle cell has a nucleus and mitochondria. Some cells naturally lack a wall.'},
        {label: 'The three belong in Bacteria because bacterial-looking DNA occurs somewhere inside each one.', hint: 'Track which structure holds the DNA. The observation supports an explanation of organelle ancestry within a eukaryotic cell.'}
      ],
      answer: 1,
      takeaway: 'The nuclei support classifying all three as eukaryotes. Their different wall structures help distinguish representative fungi, plants, and animals. Bacterial similarities in organelle DNA support the endosymbiosis explanation.'
    },
    sources: [
      {title: 'Georgia Biology Standards of Excellence, SB4a and SB4c', url: 'https://resources.finalsite.net/images/v1750856683/fultonschoolsorg/w7k4nnggnqahkphkih69/GeorgiaStandardsofExcellenceBiology.pdf#page=3'},
      {title: 'Woese, Kandler, and Wheelis, molecular comparisons and the three domains', url: 'https://doi.org/10.1073/pnas.87.12.4576'},
      {title: 'National Human Genome Research Institute, Virus', url: 'https://www.genome.gov/genetics-glossary/Virus'},
      {title: 'Martin and colleagues, chloroplast and cyanobacterial genome comparisons', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC129430/'},
      {title: 'Berkshire Community College Bioscience Image Library, Euglena microscopy footage (CC0)', url: 'https://commons.wikimedia.org/wiki/File:Video-_Euglena.webm'}
    ]
  }
];
