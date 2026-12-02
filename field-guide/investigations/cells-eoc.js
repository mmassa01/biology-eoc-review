window.EOC_CHAPTERS ??= {};
window.EOC_CHAPTERS.cells = [
  {
    id:'light',
    title:'What the Leaves Do in the Dark',
    question:'What changes when a plant goes from bright light to darkness?',
    standards:['SB1a','SB1e'],
    opening:'A greenhouse crew sees the carbon dioxide meter change when the lamps go off. Compare matched leaf chambers to find out what the reading means.',
    film:{visual:'plant',description:'Marsh grass introduces two matched model chambers. The lamps differ, and both meters start at 600 ppm. A green arrow shows leaf tissue taking in carbon dioxide in the lit chamber. Amber arrows show leaf tissue releasing carbon dioxide in both chambers. The bench has the final meter readings.',
      text:'Look at these living leaves. Both photosynthesis and cellular respiration can affect carbon dioxide in the air around them. Photosynthesis uses carbon dioxide when light is available. Respiration releases carbon dioxide in both light and dark. Run the two chambers with the same plant mass, time, and temperature, then compare the meter readings.'},
    lab:{
      directions:'Run both virtual chambers. Each contains the same mass of leaves, at the same temperature, with the same starting air. Each reading covers ten simulated minutes. The chloroplasts use light energy for photosynthesis. Mitochondria help cells make usable energy through respiration in both conditions.',
      headers:['Chamber condition','Start CO₂ (ppm)','After 10 minutes (ppm)'],
      runs:[
        {id:'light',label:'Switch the chamber lamps on',rows:[['Light, replicate 1',600,455],['Light, replicate 2',600,462]],note:'In the light, both chloroplasts and mitochondria contribute to the change in the reading. Compare the direction of that net change with the dark results.'},
        {id:'dark',label:'Block light from the matched chamber',rows:[['Dark, replicate 1',600,655],['Dark, replicate 2',600,648]],note:'The dark chamber blocks light-dependent photosynthesis. Leaf cells still use energy and respire.'},
      ],
    },
    checkpoint:{
      claim:{question:'What do the matched readings support?',options:[
        {label:'The leaves used more carbon dioxide than they released in the light, and released carbon dioxide in the dark.'},
        {label:'Turning off the light stopped photosynthesis and respiration, so the leaves no longer affected carbon dioxide.',hint:'Look at the dark readings. A rise above the starting concentration is evidence that a process continued.'},
        {label:'The leaves used carbon dioxide for photosynthesis only in darkness and released it when the lamps were on.',hint:'Track where carbon dioxide fell. Photosynthesis uses carbon dioxide and depends on light.'},
      ],answer:0},
      evidence:{question:'Which results show both directions of net change?',options:[
        {label:'The light and dark chambers both started at 600 ppm in each of the two trials.',hint:'Matching starting levels helps make the test fair. Use the ending readings too.'},
        {label:'Light fell from 600 to 455 ppm, and dark rose from 600 to 655 ppm.'},
        {label:'The dark chamber finished at 655 ppm in the first trial and 648 ppm in the second.',hint:'Those two readings are repeats in one condition. Find evidence that compares light and dark.'},
      ],answer:1},
    },
    transfer:{question:'A student places algae under a dim lamp. Carbon dioxide rises slightly even though some photosynthesis occurs. What can explain the meter reading?',options:[
      {label:'A rising reading means respiration used up more carbon dioxide.',hint:'Respiration releases carbon dioxide. A rise reflects which process has the larger effect.'},
      {label:'Carbon dioxide released by respiration can exceed the amount used by photosynthesis.'},
      {label:'Photosynthesis can occur only when the meter falls.',hint:'The meter measures a net change. Two opposing processes can run at the same time.'},
    ],answer:1,takeaway:'Use the direction of the net change to compare the effects of photosynthesis and respiration. A single chamber reading does not separately measure each rate.'},
    sources:[{title:'GaDOE Biology teacher notes, SB1',url:'https://inspire.gadoe.org/user-files/9391da0f-5dd6-4e64-8075-9bab16f9cf44.pdf'}],
  },
  {
    id:'bubble',
    title:'The Bubble Lab',
    question:'How can heating change enzyme activity after a sample has cooled?',
    standards:['SB1c'],
    opening:'Two matched pieces of potato react differently. See whether their heating history can explain the difference.',
    film:{visual:'bubble',description:'The bench film leads into a model with untreated potato, heated and cooled potato, and a blank without potato. All three are tested at the same temperature and shown on the same foam scale at the same time. The model shows a larger foam column with untreated potato. The bench has the readings from repeated runs.',
      text:'Same potato. Two different reactions. Compare the bubbles. Potato contains catalase, which helps break down hydrogen peroxide and releases oxygen. Heat one sample ahead of time and let it cool. Compare both samples at the same temperature, with a blank to see how much foam forms without potato.'},
    lab:{
      directions:'Run the untreated control, the heated and cooled sample, and the blank. Use equal potato mass where present and record foam at 30 seconds. All trials use the same test temperature and modeled amount of liquid.',
      headers:['Treatment','Foam at 30 seconds, run 1 (mm)','Run 2 (mm)'],
      runs:[
        {id:'untreated',label:'Compare the untreated potato',rows:[['Untreated',24,23]]},
        {id:'heated',label:'Compare the heated, then cooled potato',rows:[['Heated, then cooled',3,2]]},
        {id:'blank',label:'Check the blank with no potato',rows:[['No potato',1,1]]},
      ],
    },
    checkpoint:{
      claim:{question:'Which claim is supported by the matched test?',options:[
        {label:'A higher temperature during the foam test reduced the apparent catalase activity.',hint:'Both pieces were tested at the same temperature. Compare the treatments they received before the test.'},
        {label:'Prior heating reduced the apparent catalase activity in the potato model.'},
        {label:'Most of the measured foam formed from the test liquid alone, even without any potato.',hint:'Check the blank. It sets a baseline to compare with the two potato conditions.'},
      ],answer:1},
      evidence:{question:'Which evidence best supports the claim?',options:[
        {label:'The blank, with the test liquid and no potato, produced 1 mm of foam after 30 seconds in each run.',hint:'The blank sets a background level. The heating claim also needs both potato conditions.'},
        {label:'Untreated potato produced 24 mm in the first run at 30 seconds, with no heating before the test.',hint:'A single reading cannot isolate the effect of heating. Compare the two treatments and their repeat runs.'},
        {label:'Untreated potato made 24 and 23 mm of foam. Heated and cooled potato made 3 and 2 mm.'},
      ],answer:2},
    },
    transfer:{question:'Another group uses the same enzyme but records its untreated sample after 15 seconds and its heated sample after 30 seconds. How should it revise the test?',options:[
      {label:'Record both at the same elapsed time.'},
      {label:'Heat both samples before the test.',hint:'Both treatments then have the same heating history. Keep the treatment difference and match the measurement time.'},
      {label:'Use a larger piece in the heated condition.',hint:'Changing sample size adds another difference. Match conditions other than prior heating.'},
    ],answer:0,takeaway:'Heat can change protein shape and reduce enzyme activity after cooling. Compare same-time results and treat foam height as an indirect indicator.'},
    sources:[{title:'GaDOE Biology teacher notes, SB1c',url:'https://inspire.gadoe.org/user-files/9391da0f-5dd6-4e64-8075-9bab16f9cf44.pdf'}],
  },
];

window.EOC_CHAPTERS.cells.push({
  id:'division',title:'Cell Division Under the Microscope',standards:['SB1b'],
  question:'How do different kinds of cell division change the cells a parent produces?',
  opening:'A microscope image shows cells in a growing onion root. Use three model records to compare division for growth, formation of gametes, and reproduction in a bacterium.',
  film:{visual:'division',description:'A fixed onion-root micrograph shows condensed chromosomes, followed by a 3D reconstruction of chromosome movement during anaphase. The film places three models side by side so you can count both the products and the chromosome sets or copies inside them. Mitosis produces two cells with two sets each, meiosis produces four products with one set each, and binary fission leaves each new bacterium with a chromosome copy.',
    text:'A growing root needs more cells. Mitosis generally keeps the chromosome number the same in the daughter cells. In animals, meiosis reduces it in the cells that become gametes. A bacterium can reproduce by binary fission, without dividing a nucleus. Compare model records to see which outcome fits each process.'},
  lab:{
    directions:'Open the three records. Count the end products and compare their chromosome set with the starting cell. The animal meiosis example shows a model with four completed products.',
    headers:['Record','Starting cell','Products','Genetic outcome'],
    runs:[
      {id:'growth',label:'Inspect tissue growth',rows:[['Mitosis','Two chromosome sets','2 daughter cells, two sets each','Usually identical nuclear DNA']]},
      {id:'gametes',label:'Inspect a gamete-making cell',rows:[['Meiosis','Two chromosome sets','4 products, one set each','Allele combinations can differ']]},
      {id:'bacterium',label:'Inspect a bacterial cell',rows:[['Binary fission','No nucleus','2 daughter cells','Each inherits a copy of the chromosome']]},
    ],
  },
  checkpoint:{
    claim:{question:'Which conclusion explains the chromosome difference between growth cells and gamete-making cells?',options:[
      {label:'Meiosis reduces the number of chromosome sets. Mitosis maintains it.'},
      {label:'Both mitosis and meiosis leave each daughter cell with fewer chromosome sets than the cell it came from.',hint:'Compare the number of sets in a mitosis daughter cell with the number in its starting cell.'},
      {label:'Products with one chromosome set come from binary fission in this model of three division processes.',hint:'The one-set record starts with two sets and shows four products. Look at the division label.'},
    ],answer:0},
    evidence:{question:'Which two results support that conclusion?',options:[
      {label:'Binary fission begins without a nucleus and produces two cells that each inherit a chromosome copy.',hint:'That describes a different process. Compare the two processes that start with two sets.'},
      {label:'Mitosis produces two two-set cells. Meiosis produces four one-set cells.'},
      {label:'Mitosis, meiosis, and binary fission each begin with one cell before the products form.',hint:'That describes the starting point. Compare the number of sets in the products.'},
    ],answer:1},
  },
  transfer:{question:'An animal has two chromosome sets in its body cells. How many sets should each typical gamete contribute at fertilization?',options:[
    {label:'Two sets',hint:'Two sets from each parent would double the body-cell total. Follow the meiosis model.'},
    {label:'Four sets',hint:'Count the sets inside each gamete, rather than the number of products in the model.'},
    {label:'One set'},
  ],answer:2,takeaway:'Meiosis reduces the number of sets so fertilization can restore two. Mitosis instead maintains the number during growth and repair.'},
  sources:[{title:'GaDOE Biology teacher notes, SB1b',url:'https://inspire.gadoe.org/user-files/9391da0f-5dd6-4e64-8075-9bab16f9cf44.pdf'},
    {title:'Fixed onion-root micrograph, Berkshire Community College (CC0)',url:'https://commons.wikimedia.org/wiki/File:Mitotic_Stages_in_Apical_Meristem_of_Allium_Root_Tip_(23581048618).jpg'}],
});
