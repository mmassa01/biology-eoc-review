(() => {
  const part = (prompt, options, key, why) => ({prompt, options, key, why});
  const table = (caption, headers, rows) => ({caption, headers, rows});
  const entry = (form, number, skill, dok, parts, stimulus, type) =>
    ({id:form+'-cells-'+number, skill, dok, parts, stimulus, type});

  (window.EOC_PRACTICE_BANK ??= {}).cells = {
    A:[
      entry('A','01','SB1a',3,[part(
        'Two explanations for the treated cells are that they cannot make the enzyme or that they cannot release it. Which conclusion is best supported?',
        ['Enzyme production and release both increased.','Enzyme production failed before any enzyme was made.',
          'The cells can make the enzyme. Its buildup inside cells supports a problem with release.',
          'The outside medium increased production inside both groups.'],2,
        'The treated cells contain more enzyme but have less outside. That pattern supports a release problem more strongly than failure to make the enzyme.'
      )],table('Secreted enzyme after equal incubation (relative units)',['Cells','Inside','Outside'],
        [['Untreated','14','63'],['Treated','49','6']])),
      entry('A','02','SB1b',2,[part(
        'A microscope records a diploid cell from a developing insect ovary. The first division separates homologous chromosome pairs. The second separates sister chromatids. Which outcome should the researcher expect?',
        ['Cells retain the diploid number and are identical to the parent.','Four products have one chromosome from each original pair.',
          'Two products contain both chromosomes from every original pair.','Chromosome number doubles during the second division.'],1,
        'Meiosis separates homologous pairs in the first division and sister chromatids in the second. Each product is haploid.'
      )]),
      entry('A','03','SB1c',1,[part(
        'A student isolates a digestive enzyme made from a chain of amino acids. Which group does the enzyme belong to?',
        ['Carbohydrates','Lipids','Nucleic acids','Proteins'],3,
        'Amino acids are the building blocks of proteins. Many enzymes are proteins.'
      )]),
      entry('A','04','SB1d',2,[
        part('Choose the process that can account for the oxygen movement.',
          ['Osmosis','Simple diffusion','Active transport'],1,
          'Oxygen moves toward the side with a lower concentration without the cell supplying energy.'),
        part('Choose the process that can account for the sodium movement.',
          ['Active transport','Simple diffusion','Osmosis'],0,
          'Moving sodium toward its higher concentration requires an energy source.')
      ],table('Membrane transport observations',['Substance','Direction observed','Effect when ATP supply falls'],
        [['Oxygen','Toward its lower concentration','Continues'],['Sodium ions','Toward their higher concentration','Stops']]),'dropdown'),
      entry('A','05','SB1e',3,[
        part('Which explanation fits the two containers with plants and the container with water only?',
          ['Water by itself removed oxygen in darkness.','Plants increased oxygen only because cellular respiration sped up in bright light.',
            'The light prevented all cellular respiration in the plants.','Plants released more oxygen than they used in light. In darkness they continued using oxygen.'],3,
          'With plants, oxygen rose in light and fell in darkness. The dark container without plants stayed stable, so darkness alone does not explain the drop.'),
        part('The students want to test whether light intensity changes the net oxygen gain. Which additional trial would best test that claim?',
          ['Use equal plant mass, water volume, time and temperature. Vary only light intensity.',
            'Use a brighter lamp and add more plants on the same day.','Compare different plants kept at different temperatures.',
            'Compare oxygen in only one plant container under the brightest lamp.'],0,
          'Keep other conditions equal while changing light intensity. A difference in oxygen gain can then be linked more clearly to light.')
      ],table('Dissolved oxygen after 40 minutes',['Container','Light','Initial (mg/L)','Final (mg/L)'],
        [['Plants in water','Bright','5.0','7.3'],['Plants in water','Dark','5.0','3.8'],['Water only','Dark','5.0','5.0']]),'pair'),
      entry('A','06','SB1c',2,[part(
        'A student says chilling and strong heating have the same permanent effect on this enzyme. Which result best challenges that claim?',
        ['The chilled sample and heated sample have nearly equal rates during treatment.',
          'The room-temperature sample reacts faster than both during treatment.',
          'The chilled sample recovers near its usual rate at room temperature. The strongly heated sample stays slow.',
          'The heated sample’s starting rate is lower than the chilled sample’s rate.'],2,
        'Recovery after chilling and little recovery after strong heating support different effects on the enzyme.'
      )],table('Product made per minute',['Treatment','During treatment','After return to 22°C'],
        [['22°C throughout','30','30'],['5°C for 10 min','4','29'],['75°C for 10 min','1','2']])),
      entry('A','07','SB1a',1,[part(
        'In an animal cell, where are amino acids joined into a new protein?',
        ['Ribosome','Golgi apparatus','Lysosome','Cell membrane'],0,
        'Ribosomes read the instructions in messenger RNA and link amino acids into a protein.'
      )])
    ],
    B:[
      entry('B','01','SB1a',3,[part(
        'A student says the treated cells barely take particles inside. Another says the cells take particles in but break them down more slowly. Which statement best evaluates these explanations?',
        ['The cells stopped taking up particles because fewer products formed.',
          'The cells took up similar numbers of particles. The intact particles suggest that breakdown slowed after uptake.',
          'The cells broke down particles more quickly because more were still visible at the end.',
          'The data show that the cells increased both particle uptake and breakdown.'],1,
        'Both groups took up about the same number. Later, the treated cells held more intact particles and contained fewer products of digestion, which supports slowed breakdown.'
      )],table('Particles and products inside cells after feeding',['Cell group','Particles taken up at 5 min','Intact particles at 30 min','Digestion products at 30 min'],
        [['Untreated','24','5','High'],['Treated','25','21','Low']])),
      entry('B','02','SB1b',2,[part(
        'Researchers track a cell near a growing root tip. After DNA is copied, the cell divides once. Each daughter has the same chromosome number as the original cell. Which process fits?',
        ['Fertilization produced a new diploid cell.','Meiosis separated homologous pairs and then sister chromatids.',
          'Mitosis distributed copied chromosomes to two daughter cells.','DNA replication alone produced two cells.'],2,
        'In mitosis, copied chromosomes are separated in one nuclear division. Both daughter cells retain the original chromosome number.'
      )]),
      entry('B','03','SB1c',1,[part(
        'What type of molecule forms most of the double layer of a typical animal cell membrane?',
        ['Nucleic acid','Carbohydrate','Amino acid','Phospholipid'],3,
        'Phospholipids have water-attracting heads and water-repelling tails that organize into a bilayer.'
      )]),
      entry('B','04','SB1d',2,[part(
        'Select two conclusions that follow from the measurements.',
        ['Overall, water moved into bag X.','Overall, water left both bags.',
          'Water must have carried dissolved sugar across both membranes.','Overall, water moved out of bag Y.'],[0,3],
        'Water was the only substance that could cross. Bag X gained mass as water entered, and bag Y lost mass as water left.'
      )],table('Bags that allow only water to cross',['Bag','Starting mass (g)','Final mass (g)'],
        [['X','18.0','20.2'],['Y','18.0','16.4']]),'multi'),
      entry('B','05','SB1e',3,[
        part('Which explanation best accounts for both gas changes in the well-lit container with algae?',
          ['Photosynthesis used carbon dioxide and produced oxygen at rates that outweighed respiration.',
            'The algae stopped both photosynthesis and respiration.','Respiration used carbon dioxide and released oxygen.',
            'The container water produced oxygen on its own at the same rate as the algae.'],0,
          'The algae container lost carbon dioxide and gained oxygen. The water-only control was stable, supporting net photosynthesis by the algae.'),
        part('A student argues that algae perform no respiration under those conditions. Which additional observation would most directly challenge that explanation?',
          ['Water temperature rose after the containers were placed in bright light.',
            'Oxygen rises even faster when the algae receive more light.',
            'The same algae consume oxygen when photosynthesis is temporarily stopped while other conditions remain constant.',
            'The water-only container stays stable when it receives less light.'],2,
          'Oxygen use when photosynthesis is stopped shows the algae can respire. The net increase in oxygen in light can conceal ongoing oxygen use.')
      ],table('Net gas changes over a short interval under equal lighting',['Container','Carbon dioxide','Oxygen'],
        [['Water and algae','Decreased','Increased'],['Water only','No change','No change']]),'pair'),
      entry('B','06','SB1c',2,[part(
        'If the enzyme is available in equal amounts in all three tubes, which explanation best connects the results to the enzyme’s structure?',
        ['The enzyme has a binding site that fits its substrate better than other molecules.',
          'The enzyme becomes equal parts of both products after mixing.','The enzyme must be depleted as soon as the reaction begins.',
          'Any similar-looking molecule always reacts equally fast with the same enzyme.'],0,
        'The enzyme rapidly processes one substrate and acts slowly on a related one. This is consistent with a binding site that fits one substrate better.'
      )],{...table('Product made by enzyme in 5 minutes',['Substrate','Product (relative units)'],
        [['Substrate L','41'],['Related substrate M','4'],['No substrate','0']]),chart:true}),
      entry('B','07','SB1a',1,[part(
        'Which structure contains most of the DNA in a typical human body cell?',
        ['Endoplasmic reticulum','Cell membrane','Nucleus','Golgi apparatus'],2,
        'The nucleus contains most of a typical human body cell’s DNA. A small amount is also found in mitochondria.'
      )])
    ]
  };
})();
