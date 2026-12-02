window.EOC_CHAPTERS ??= {};
window.EOC_CHAPTERS.ecology = [
  {
    id: 'runoff',
    title: 'Keep the Creek Breathing',
    question: 'Which runoff plan protects the creek while keeping enough room for the school garden?',
    standards: ['SB5c', 'SB5d'],
    opening: 'Return to the creek crew’s tank notebook. Then test three runoff plans and recommend one to the school. The model uses two design targets: nitrate at or below 5 mg/L and at least 80% of the original garden area.',
    film: {
      visual: 'field',
      text: 'The crew traced a drop in dissolved oxygen to a nutrient pulse in its matched tank model. Now the school wants to keep nutrients out of the creek without giving up too much growing space. Check the tank evidence first. Then compare what each garden plan sends downstream and how much garden space it leaves.',
      description: 'A coastal field team introduces a model of matched tanks that differ in nutrients. Then one simulated storm passes over gardens with no strip, a narrow strip, or a wide strip. Compare runoff nitrate with the amount of growing area left.',
    },
    lab: {
      directions: 'Open the matched tank record first. Then use the same simulated storm, soil, slope, and fertilizer amount to compare the runoff plans. Evaluate each plan against both school targets.',
      headers: ['Model or garden plan', 'Day 5 oxygen (mg/L)', 'Runoff nitrate (mg/L)', 'Garden area retained'],
      runs: [
        {
          id: 'oxygen',
          label: 'Read the matched tank notebook',
          rows: [
            ['No extra nutrients, tank 1', '7.0', 'n/a', 'n/a'],
            ['Extra nutrients, tank 1', '2.8', 'n/a', 'n/a'],
          ],
          note: 'Original matched tanks, replicate 1. Both began at 7.4 mg/L. The class matched water source, light, temperature, and circulation.',
        },
        {
          id: 'buffers',
          label: 'Run the garden storm comparison',
          rows: [
            ['No planted strip', 'n/a', '14', '100%'],
            ['Narrow planted strip', 'n/a', '5', '90%'],
            ['Wide planted strip', 'n/a', '3', '75%'],
          ],
          note: 'Runoff nitrate is a concentration. Garden area is the percentage still available for growing. The school asks for nitrate at or below 5 mg/L and at least 80% of the original garden area.',
        },
      ],
    },
    checkpoint: {
      claim: {
        question: 'Which plan best satisfies the school’s two design targets while addressing the problem seen in the tank model?',
        options: [
          {label: 'Recommend the wide strip because the lowest nitrate reading is enough to meet both school targets.', hint: 'The wide strip reaches 3 mg/L. Check whether its remaining 75% garden area also meets the school’s target.'},
          {label: 'Recommend the narrow strip because it meets both targets and reduces nitrate in runoff in this model.', hint: 'The narrow strip reaches the 5 mg/L limit and keeps 90% of the garden.'},
          {label: 'Recommend no strip because keeping the whole garden is enough to meet the runoff and area targets.', hint: 'Keeping all the space meets the area target. Compare 14 mg/L with the school’s nitrate limit.'},
        ],
        answer: 1,
      },
      evidence: {
        question: 'Which evidence best explains both why nutrient runoff matters and why your recommendation meets the design targets?',
        options: [
          {label: 'Both tanks started at 7.4 mg/L oxygen. The wide strip reached 3 mg/L nitrate and left 75% of the original garden area available.', hint: 'The starting values show the tanks began alike. Add the Day 5 oxygen comparison and check both outcomes of the plan you chose.'},
          {label: 'With extra nutrients, the model tank ended at 2.8 mg/L oxygen. That reading predicts the creek will reach 2.8 mg/L after every storm.', hint: 'The reading comes from a model with matched tank conditions. Use the two Day 5 readings to support a claim about the model, then check the garden results.'},
          {label: 'Oxygen ended at 2.8 mg/L with extra nutrients and 7.0 without. The narrow strip left 5 mg/L nitrate and 90% of the garden.', hint: 'That evidence connects the tank contrast to both outcomes of the garden trial.'},
        ],
        answer: 2,
      },
    },
    transfer: {
      question: 'A park’s rain garden reaches its nitrate target after small storms. After heavy storms, some flow bypasses the garden and the outlet exceeds the target. Which next step would best test a solution to that failure?',
      options: [
        {label: 'Add a second inlet that spreads the flow. Compare the original and revised plans during matched heavy-storm trials, measuring bypass flow and outlet nitrate.', hint: 'That changes the design, repeats the conditions that caused failure, and measures both the failure and the water-quality result.'},
        {label: 'Add a second inlet and test only after small storms that the original design already handles.', hint: 'Small storms missed the problem. Test the revision during the heavy-storm conditions that caused runoff to bypass the garden.'},
        {label: 'Replace yesterday’s nitrate reading with today’s water color and leave the inlet as it is.', hint: 'A color observation cannot measure nitrate concentration or tell whether the inlet revision reduces bypass.'},
      ],
      answer: 0,
      takeaway: 'Match the test to the failure. A direct measurement and a fair comparison let you judge whether a design meets its targets before recommending it for the field.',
    },
    sources: [
      {title: 'NOAA National Ocean Service · What is eutrophication?', url: 'https://oceanservice.noaa.gov/facts/eutrophication.html'},
      {title: 'U.S. EPA and NOAA · Vegetated filter strips and runoff management', url: 'https://www.epa.gov/sites/default/files/2018-10/documents/guidance-management-measures-nonpoint.pdf'},
    ],
  },
  {
    id: 'food-web',
    title: 'Follow the Marsh Food Web',
    question: 'How could less sunlight reaching producers affect fish higher in the food web?',
    standards: ['SB5a', 'SB5b', 'SB5e'],
    opening: 'A redfish hunting in a tidal creek depends on energy that entered the food web long before its last meal. Start with the plankton beneath the surface. Test what happens when one group receives less light.',
    film: {
      visual: 'redfish',
      text: 'Watch that redfish searching in the shallows. In our model, phytoplankton capture light energy. Tiny animals eat the phytoplankton. Small fish eat those animals, and a redfish can eat the small fish. Follow the feeding arrows from food to eater. What would you expect farther up the web if less light reached the producers?',
      description: 'A redfish tail breaks the surface of a tidal creek. Arrows show energy entering phytoplankton as light and passing from phytoplankton to zooplankton, forage fish and redfish. Matched tanks then compare how much light reaches the producers.',
    },
    lab: {
      directions: 'Compare three unshaded and three shaded estuary tanks over the same simulated 12 days. The starting populations, temperature, salinity, and dissolved oxygen match. No fish enter or leave during the run. Shading changes only the light reaching the producers. In this model, phytoplankton feed zooplankton, and zooplankton feed small forage fish.',
      headers: ['Recorded measurement', 'Tank 1', 'Tank 2', 'Tank 3'],
      runs: [
        {
          id: 'reference',
          label: 'Run the unshaded tanks',
          rows: [
            ['Starting forage fish count', '20', '20', '20'],
            ['Energy stored in new phytoplankton biomass, units', '1,000', '980', '1,020'],
            ['Energy stored in new zooplankton biomass, units', '110', '106', '113'],
            ['Day 12 forage fish count', '19', '18', '19'],
          ],
          note: 'The energy rows measure chemical energy stored in new biomass during the same 12 days. Carbon enters phytoplankton biomass from dissolved carbon dioxide and moves through feeding. Respiration and decomposition return some carbon to the water as carbon dioxide. Energy also moves through feeding, and some dissipates as heat.',
        },
        {
          id: 'shade',
          label: 'Run the shaded tanks',
          rows: [
            ['Starting forage fish count', '20', '20', '20'],
            ['Energy stored in new phytoplankton biomass, units', '600', '620', '590'],
            ['Energy stored in new zooplankton biomass, units', '64', '68', '62'],
            ['Day 12 forage fish count', '12', '13', '11'],
          ],
          note: 'Light is the difference modeled between runs. Compare matching measurements across runs and check whether the pattern repeats in each tank.',
        },
      ],
    },
    checkpoint: {
      claim: {
        question: 'Which explanation best connects the change in light to a population effect in this modeled food web?',
        options: [
          {label: 'With less light, phytoplankton store less energy in new growth, zooplankton have less food energy available, and fewer forage fish survive.', hint: 'This explanation follows the feeding path from producers through the consumers.'},
          {label: 'Shade reduces the fish population first, so fewer forage fish send energy back through the zooplankton to the phytoplankton.', hint: 'Read each feeding arrow from food to eater. Start with the organisms that capture light energy.'},
          {label: 'Shade reduces the energy phytoplankton store, but zooplankton replace that energy by using heat released by the forage fish.', hint: 'Released heat cannot replace the input of usable light energy. Compare the food available to the animals in each tank.'},
        ],
        answer: 0,
      },
      evidence: {
        question: 'Which matched tank evidence best supports the full explanation from light to producer to consumer to fish?',
        options: [
          {label: 'In shaded tank 1, the fish count fell from 20 at the start to 12 on Day 12. In unshaded tank 1, it went from 20 to 19.', hint: 'The fish counts show a population change. Include matching producer and zooplankton readings to show how the effect moved through the web.'},
          {label: 'Unshaded versus shaded tank 1 had 1,000 versus 600 energy units in new producer biomass, 110 versus 64 in new zooplankton biomass, and 19 versus 12 fish on Day 12.', hint: 'Those measurements link the light treatment to the producer, the consumer, and the fish population.'},
          {label: 'Both tank groups started with 20 fish per tank and used three tanks each. The fish populations were counted again on Day 12.', hint: 'Matching starting counts makes the comparison fair. Compare the readings during and after the run to find what changed.'},
        ],
        answer: 1,
      },
    },
    transfer: {
      question: 'At another estuary, a model tests a different limit. After five days, 13 of 15 zooplankton survive at 15 parts per thousand salt, while 4 of 15 survive at 30 parts per thousand. Other conditions match. Algae stay abundant in both groups, and the local small fish mainly eat those zooplankton. Which prediction is supported?',
      options: [
        {label: 'Small fish will have the same food supply at both salt levels because the algae stay abundant.', hint: 'The fish in this model eat zooplankton. Follow the change in the fish’s food source even while the algae remain abundant.'},
        {label: 'Small fish are certain to die at exactly 30 parts per thousand because that salt level reduced zooplankton survival.', hint: 'The study measured zooplankton survival at two salt levels. Use those readings to make a prediction about prey available to the fish.'},
        {label: 'At the higher salt level, fewer zooplankton survive in the model, so the fish may have less prey available even while algae remain abundant.', hint: 'This prediction links the measured survival difference to a feeding relationship and stays within the model.'},
      ],
      answer: 2,
      takeaway: 'A food-web effect can start anywhere along a feeding path. Here the salt treatment limits a consumer, so its predators can lose a food source despite plenty of producers. Energy moves through feeding, while matter such as carbon can return to the environment and be reused.',
    },
    sources: [
      {title: 'NOAA · Aquatic food webs', url: 'https://www.noaa.gov/education/resource-collections/marine-life/aquatic-food-webs'},
      {title: 'NOAA Library · Resource Atlas of the Apalachicola Estuary, food-web section', url: 'https://repository.library.noaa.gov/view/noaa/41666/noaa_41666_DS1.pdf'},
      {title: 'NOAA Estuary Education · Survival in an estuary', url: 'https://coast.noaa.gov/data/estuaries/pdf/survival-in-an-estuary-teacher-guide.pdf'},
      {title: 'Georgia Department of Education · Biology standards guidance', url: 'https://inspire.gadoe.org/user-files/9391da0f-5dd6-4e64-8075-9bab16f9cf44.pdf'},
    ],
  },
];
