window.EOC_LABS ??= {};
window.EOC_LABS.classification = {
  title: 'The Wingprint Mystery',
  standard: 'SB4b',
  question: 'Which insects share the most recent common ancestor in our specimen set?',
  opening: 'The museum needs a family tree for four insects. Help the exhibit team decide which two belong on the closest branches. You’ll practice reading a tree, compare wing scans, and use the results to defend your recommendation.',
  predictionQuestion: 'Which pair would you investigate first as possible close relatives?',
  predictionNote: 'Make a first guess. You’ll compare the specimens and may change your mind after you see the scans.',
  predictions: ['Monarch and bumblebee', 'Monarch and painted lady', 'Bumblebee and housefly'],
  film: [
    {visual: 'monarch', text: 'Look closely at the monarch. Its bright wings are covered with overlapping scales too small to see at this distance.'},
    {visual: 'bee', text: 'Here comes a bumblebee. It can fly and visit flowers too. Would you put it on the same branch as the monarch?'},
    {visual: 'monarch', text: 'A museum team sent four specimen records. Compare the same wing features on every specimen, then decide which two belong on the closest branches.'}
  ],
  steps: [
    {
      title: 'Pick a clue you can compare',
      visualDescription: 'In the practice scans, Image A starts at 40×, where overlapping scales are visible. Image B starts at 1× and the detail is unresolved. Once B is at 40×, its surface is clear and shows no overlapping scales. The images show the same region of each wing.',
      teach: 'Visiting a flower is a behavior. Wing covering is a body feature an insect can inherit. Compare the same wing region at the same magnification. If you cannot see the detail, record it as unresolved.',
      directions: 'Use the film to compare where the insects were seen with the structures you could examine on each insect.',
      question: 'Both animals visited flowers. Which next observation would give you a more useful clue about how to group them?',
      options: [
        {label: 'Compare whether their wings are covered in overlapping scales under the same magnification.', hint: ''},
        {label: 'Record the flower color where each insect landed.', hint: 'Flower color describes the plant each insect visited. Look for a feature the insects may have inherited.'},
        {label: 'Check whether both insects can fly.', hint: 'Flight is common across several insect groups. Compare a more specific feature of the wings.'}
      ],
      answer: 0,
      fresh: {
        question: 'A beetle and a fly land on the same leaf. What new evidence could help separate them into groups?',
        options: [
          {label: 'How long each one stayed on the leaf', hint: 'Time spent on a leaf can change between visits. Check a body structure.'},
          {label: 'Whether the front wings form a hard cover', hint: ''},
          {label: 'Whether they both have six legs', hint: 'Six legs support placing both among insects. They would be less useful for separating this pair.'}
        ],
        answer: 1
      },
      takeaway: 'A specific inherited structure can distinguish groups even when the organisms share a habitat or behavior.'
    },
    {
      title: 'Follow the nearest branch point',
      visualDescription: 'In a practice tree, follow Sample A and Sample B backward from the tips. Their paths meet before they join Sample C at an older branch point.',
      teach: 'Each tip of a cladogram shows one group. Start at two tips and trace back until the lines meet. That branch point is their most recent common ancestor. The pair that meets before joining another branch fits closer together on the tree.',
      directions: 'A branch point represents a common ancestor. Trace from the tips until the two lines meet.',
      question: 'In a sample tree, dragonfly and damselfly branches meet first. The beetle branch joins farther back. What does the first branch point represent?',
      options: [
        {label: 'The most recent common ancestor shared by the dragonfly and damselfly', hint: ''},
        {label: 'The living dragonfly turning into a damselfly', hint: 'Both living species are at the tips. Look back to the shared branch point for their ancestor.'},
        {label: 'The most recent common ancestor of the dragonfly, damselfly, and beetle', hint: 'Trace the beetle branch too. It joins farther back than the node shared by the dragonfly and damselfly.'}
      ],
      answer: 0,
      fresh: {
        question: 'On another tree, moth and butterfly branches meet first, and the beetle branch joins farther back. Which pair shares the more recent common ancestor?',
        options: [
          {label: 'The moth and beetle', hint: 'Follow those lines until they meet. They reach the older node with the beetle.'},
          {label: 'The butterfly and beetle', hint: 'Follow those lines until they meet. They reach the older node with the beetle.'},
          {label: 'The moth and butterfly', hint: ''}
        ],
        answer: 2
      },
      takeaway: 'A closer relationship is shown by a more recent shared node. Rotating the branches around a node leaves that relationship unchanged.'
    }
  ],
  trial: {
    directions: 'Choose a scan plan. Run the comparison, then decide whether your notebook lets you compare the wing coverings of all four specimens.',
    variable: 'Evidence collection plan',
    options: [
      {
        id: 'matched',
        label: 'Scan all four specimens at 40×',
        control: 'Compare the same upper-wing region at 40× on every specimen and use the same rule for scoring wing-scale coverage.',
        rows: [
          ['Monarch', '40×', '2', 'Overlapping scales present'],
          ['Painted lady', '40×', '2', 'Overlapping scales present'],
          ['Bumblebee', '40×', '2', 'No overlapping scale cover'],
          ['Housefly', '40×', '1', 'No overlapping scale cover']
        ]
      },
      {
        id: 'uneven',
        label: 'Inspect the first two at 40× and the rest at 1×',
        control: 'Changing magnification makes it harder to resolve the same detail on the bumblebee and housefly.',
        rows: [
          ['Monarch', '40×', '2', 'Overlapping scales present'],
          ['Painted lady', '40×', '2', 'Overlapping scales present'],
          ['Bumblebee', '1×', '2', 'Detail unresolved'],
          ['Housefly', '1×', '1', 'Detail unresolved']
        ]
      },
      {
        id: 'distant',
        label: 'Use the field footage alone',
        control: 'Field footage shows appearances and behaviors. The wing surfaces are too far away to score the same way for all four specimens.',
        rows: [
          ['Monarch', 'Field view', 'Unscored', 'Detail unresolved'],
          ['Painted lady', 'Field view', 'Unscored', 'Detail unresolved'],
          ['Bumblebee', 'Field view', 'Unscored', 'Detail unresolved'],
          ['Housefly', 'Field view', 'Unscored', 'Detail unresolved']
        ]
      }
    ],
    headers: ['Specimen', 'View', 'Pairs of flight wings', 'Wing surface'],
    question: 'Does your plan let you check for the same small feature on every specimen? Look for a clear wing-surface result on all four specimens.',
    answerIds: ['matched'],
    hint: 'An unresolved detail is missing evidence. Scan each specimen at the same magnification before comparing wing coverings.'
  },
  passage: [
    'A field sighting can show which animals use the same food source or habitat.',
    'Biologists use a cladogram to model common ancestry, and each branch point represents a shared ancestor.',
    'Adult butterflies and moths typically have wings covered with overlapping scales, an inherited feature used to identify Lepidoptera.',
    'A housefly has one pair of flight wings, while adult bumblebees and the two butterflies in this set have two pairs.',
    'Taxonomists can compare several body structures and DNA evidence to test relationships that are uncertain from one trait alone.'
  ],
  citation: 2,
  citationFeedback: [
    'This sentence describes habitat or food use. It does not connect the wing feature to a classification group.',
    'This explains what a node means. Find the sentence that identifies the specific inherited trait from your scans.',
    'This is the relevant sentence. It identifies overlapping wing scales as evidence for grouping butterflies and moths.',
    'Wing-pair count separates the housefly in this set. It does not distinguish the butterflies from the bumblebee.',
    'This is a good limitation to include. The direct support for your claim should name the wing feature you observed.'
  ],
  writing: {
    prompt: 'Tell the museum which two specimens to place on the closest branches. Compare what your matched scans found in the butterflies and the other specimens. Cite the numbered source sentence and explain how the shared inherited trait supports one branch in this simplified model.',
    claim: {
      label: 'Which relationship are you claiming?',
      options: ['Monarch and bumblebee share the closest branch because both visit flowers.', 'Monarch and painted lady share the closest branch in this specimen set.', 'Painted lady descended from the living monarch.'],
      answer: 1
    },
    evidence: {
      label: 'Which notebook result supports the branch?',
      options: ['All four specimens were examined.', 'Three specimens had two pairs of flight wings.', 'Both butterflies had overlapping wing scales at 40×, while neither of the other specimens had that covering.'],
      answer: 2
    },
    reasoning: {
      label: 'How does the evidence support your claim?',
      options: ['The butterflies share an inherited wing structure that distinguishes them from the other two in this model.', 'Flying serves the same purpose for every specimen, so all four must share the same recent node.', 'The paired wing surfaces show that the monarch is the painted lady’s immediate ancestor.'],
      answer: 0
    }
  },
  transfer: {
    revisitSteps: [0, 0, 1],
    question: 'In a new comparison, a pigeon, a bat, and a mouse have backbones. The bat and mouse have hair and nurse their young. The bat and pigeon can both fly. Which pair shares the more recent common ancestor in this set?',
    options: [
      {label: 'Bat and pigeon, because they both fly', hint: 'Similar functions can evolve in different groups. Compare the inherited mammal traits.'},
      {label: 'Pigeon and mouse, because both have backbones', hint: 'All three share a backbone. Find the pair that also shares more specific traits.'},
      {label: 'Bat and mouse, because they share hair and nursing', hint: ''}
    ],
    answer: 2,
    takeaway: 'Hair and nursing support grouping the bat and mouse as mammals. Flight alone is weaker evidence for a shared recent branch in this set.'
  },
  sources: [
    {title: 'Smithsonian National Museum of Natural History, Butterflies and Beyond', url: 'https://naturalhistory.si.edu/education/teaching-resources/life-science/butterflies-and-beyond'},
    {title: 'University of Illinois Carl R. Woese Institute for Genomic Biology, Insect Orders and Wing Structures', url: 'https://www.igb.illinois.edu/sites/default/files/uploads/Wings%20of%20Things.pdf'},
    {title: 'University of Arkansas Cooperative Extension, Making an Insect Collection', url: 'https://www.uaex.uada.edu/publications/pdf/MP-83.pdf'}
  ]
};
