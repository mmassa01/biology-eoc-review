window.EOC_MISSION_CHECKPOINTS = {
  classification: {
    claim: {
      question:'The museum can group only two of the four specimens as closest relatives in this model. Which placement is supported?',
      options:[
        {label:'Put monarch and bumblebee together because both visit flowers and were observed with two flight-wing pairs.',hint:'Flower visits describe behavior. Compare the wing surfaces scored at matching magnification.'},
        {label:'Put monarch and painted lady together because they share a specific inherited wing trait.'},
        {label:'Put bumblebee and housefly together because both have the same number of flight-wing pairs.',hint:'Read the flight-wing column for each of those two specimens. Their scores differ.'},
      ],answer:1,
    },
    evidence: {
      question:'Which recorded comparison best supports that placement?',
      options:[
        {label:'At 40×, both butterflies had overlapping scales. The bumblebee and housefly lacked that covering.'},
        {label:'At 40×, monarch and bumblebee each had two flight-wing pairs, a count the painted lady also shared.',hint:'The painted lady has two flight-wing pairs as well. Compare the more specific surface feature.'},
        {label:'All four records used 40×, so the wing surfaces could be compared under the same viewing conditions.',hint:'Matching magnification makes the comparison fair. Add the result that separates the two butterflies from the other specimens.'},
      ],answer:0,
    },
  },
  ecology: {
    claim: {
      question:'Which claim does your matched tank trial support?',
      options:[
        {label:'The tanks circulated at different rates, and the change in circulation caused the difference in oxygen.',hint:'Read what the matched plan held constant. Focus on the one treatment it changed.'},
        {label:'Adding nutrients was followed by more algae and lower oxygen in this tank model.'},
        {label:'The tank results prove that extra nutrients in runoff caused fish to leave the real creek.',hint:'Your measurements were made in the model. Look for a conclusion bounded to those tank results.'},
      ],answer:1,
    },
    evidence: {
      question:'Which comparison best supports the oxygen part of that claim?',
      options:[
        {label:'In replicate 1, both tanks started at 7.4 mg/L of oxygen, with the same circulation before the nutrient treatment.',hint:'That makes a good starting comparison. Include the Day 5 readings from both groups.'},
        {label:'In the extra-nutrient tank for replicate 1, the algae signal measured 38 on Day 2 under the matched circulation plan.',hint:'That reading tracks algae. The question asks for a direct oxygen comparison.'},
        {label:'On Day 5, replicate 1 had 2.8 mg/L oxygen with extra nutrients and 7.0 mg/L without added nutrients.'},
      ],answer:2,
    },
  },
  evolution: {
    claim: {
      question:'Which conclusion is supported by the matched seed trays?',
      options:[
        {label:'Deep beaks became more common among offspring in the hard-seed trials of this model.'},
        {label:'The adults grew deeper beaks after they encountered hard seeds, and offspring inherited the change.',hint:'The measured change is a count across generations. The model does not report any adult changing its beak.'},
        {label:'Deep beaks are always advantageous, regardless of available food.',hint:'Compare the two seed conditions. A trait’s advantage depends on the conditions tested.'},
      ],answer:0,
    },
    evidence: {
      question:'Which matched result shows a change in trait frequency across generations?',
      options:[
        {label:'Run 1 started with 40 adult birds in each seed tray, including 20 with deep beaks and 20 with shallow beaks.',hint:'The total sample size sets the denominator. Compare how many of those 40 had deep beaks with a count among offspring.'},
        {label:'Run 1 had 20 of 40 deep-beaked adults at first, then 29 of 40 deep-beaked offspring on hard seeds and 20 of 40 on soft seeds.'},
        {label:'On hard seeds in run 1, six shallow-beaked adults survived, out of the 20 shallow-beaked adults at the start.',hint:'That is a survival reading. The claim asks you to compare the share among offspring with the starting share.'},
      ],answer:1,
    },
  },
};
