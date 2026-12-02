(window.EOC_PRACTICE_BANK ??= {}).ecology = {
  A: [
    {
      id: 'A-ecology-01', skill: 'SB5a', dok: 2,
      stimulus: {
        caption: 'Seedlings on matched patches of dunes',
        headers: ['Patch treatment', 'Seedlings at start', 'Seedlings alive after 6 weeks'],
        rows: [['Extra water only', 40, 31], ['Wind barrier only', 40, 15], ['Extra water and wind barrier', 40, 32], ['No change', 40, 14]]
      },
      parts: [{
        prompt: 'Which factor most clearly limited seedling survival during the study?',
        options: ['Water availability, because survival rose in both watered treatments.', 'Wind exposure, because the combined treatment had the most survivors.', 'Starting population size, because each patch began with forty seedlings.', 'The wind barrier and extra water equally, because either treatment increased survival.'],
        key: 0, why: 'Watering raised survival with or without a barrier. A barrier alone barely changed survival compared with the untreated patch.'
      }]
    },
    {
      id: 'A-ecology-02', skill: 'SB5a', dok: 2,
      parts: [{
        prompt: 'Few sea otters live in a coastal bay. After the remaining otters leave, grazing sea urchins increase and the kelp forest declines. Which explanation supports classifying the otters as a keystone species?',
        options: ['The otters use kelp directly for food, so their absence lowers kelp growth.', 'The otters became the most abundant animal after the kelp declined.', 'By eating urchins, a small number of otters can affect much of the community.', 'The otters and kelp respond to each other without affecting other species.'],
        key: 2, why: 'Otter predation limits a grazer. Losing even a small predator population can change the abundance of organisms at other trophic levels.'
      }]
    },
    {
      id: 'A-ecology-03', skill: 'SB5b', dok: 2,
      stimulus: {chart:true, 
        caption: 'Energy in a heathland food chain',
        headers: ['Organism', 'Stored energy (kJ per square meter)'],
        rows: [['Heather shrubs', 6000], ['Leaf beetles', 660], ['Insect-eating birds', 55]]
      },
      parts: [{
        prompt: 'What percentage of the beetles’ stored energy is present in the birds’ biomass?',
        options: ['About 0.9%', 'About 8.3%', 'About 11%', 'About 91.7%'],
        key: 1, why: 'Divide 55 kJ by 660 kJ, then multiply by 100. The result is about 8.3%.'
      }]
    },
    {
      id: 'A-ecology-04', skill: 'SB5b', dok: 1,
      parts: [{
        prompt: 'Which soil organism acts as a decomposer when it breaks down dead leaves and releases nutrients?',
        options: ['A fern that makes sugars from sunlight.', 'A caterpillar that eats fresh leaves.', 'A spider that captures living insects.', 'A fungus that absorbs nutrients from fallen leaves.'],
        key: 3, why: 'Decomposers break down dead material. Fungi return nutrients to the environment in forms other organisms can use.'
      }]
    },
    {
      id: 'A-ecology-05', skill: 'SB5c', dok: 3, type: 'pair',
      stimulus: {
        caption: 'Floodplain plots before and after a rare flood',
        headers: ['Plot condition', 'Number of plant species before flood', 'Number 1 month later', 'Number 12 months later', 'Dominant plants before and 12 months after'],
        rows: [['Flooded', 12, 5, 12, 'Grasses before; sedges after'], ['Unflooded comparison', 13, 13, 13, 'Grasses both times']]
      },
      parts: [
        {
          prompt: 'Which claim best evaluates recovery in the flooded plots?',
          options: ['The original community recovered because the number of species returned to twelve.', 'The number of species recovered while dominant plants changed, so one measure alone misses a lasting effect.', 'The flood increased the final number of plant species relative to the start.', 'The flooded plots stayed equally disturbed for the full twelve months.'],
          key: 1, why: 'The species count returned to its starting value, but the dominant group changed. Counting species alone does not show whether the original community returned.'
        },
        {
          prompt: 'Which follow-up would help distinguish continuing succession from a lasting shift to a sedge-dominated community?',
          options: ['Survey plant diversity once at another floodplain with no record of past floods.', 'Estimate water depth during the original flood from photographs.', 'Count the plots’ total number of plants again without identifying them.', 'Track the relative abundance of grasses and sedges in both sets of plots over time.'],
          key: 3, why: 'Repeated measurements of which plants dominate, with an unflooded comparison, show whether the altered community persists or continues to change.'
        }
      ]
    },
    {
      id: 'A-ecology-06', skill: 'SB5c', dok: 2,
      parts: [{
        prompt: 'After a moderate forest fire, mature stems die but the soil and some underground roots remain. Which early change is most likely?',
        options: ['Resprouting plants and fast-growing species use the remaining soil and extra light.', 'New soil must form from bare rock before the first plants can grow.', 'Shade-tolerant trees immediately fill the newly opened canopy.', 'Species composition returns to its prefire state as soon as the fire ends.'],
        key: 0, why: 'Secondary succession can begin quickly when soil and some living plant tissue remain. Open areas favor early resprouts and fast-growing colonists.'
      }]
    },
    {
      id: 'A-ecology-07', skill: 'SB5d', dok: 3, type: 'multi',
      stimulus: {
        caption: 'Night lighting and insect visitors to flowers',
        headers: ['Matched plot treatment', 'Average visits per hour before treatment', 'Average visits per hour during treatment'],
        rows: [['Shielded lamps focused on the path', 22, 20], ['Unshielded lamps beside the path', 21, 8], ['No lamps', 22, 21]]
      },
      parts: [{
        prompt: 'Select the TWO recommendations best supported by this study.',
        options: ['Install unshielded lamps because the weakest insect response indicates adaptation.', 'Measure only daytime visitors to evaluate the effect of the new night lights.', 'Use shielded lamps where lights are needed and aim them away from flowering areas.', 'Conclude that low visitation already reduced the region’s insect populations.', 'Track insect visits and seed production over subsequent seasons at shielded and unlit locations.'],
        key: [2, 4], why: 'Shielding was associated with far fewer lost visits than unshielded lighting. Measuring visits and seed production over time would test whether shielding protects the pollination service.'
      }]
    },
    {
      id: 'A-ecology-08', skill: 'SB5d', dok: 2,
      parts: [{
        prompt: 'A reservoir receives extra phosphorus from nearby sources. Which action is most likely to reduce future algal blooms by addressing the source?',
        options: ['Remove algae from the surface each time a bloom forms.', 'Release additional fish after each bloom lowers oxygen.', 'Use pumps to add oxygen during the largest bloom.', 'Repair the wastewater treatment system to reduce phosphorus in the discharge.'],
        key: 3, why: 'Reducing phosphorus before it enters the reservoir addresses a cause of the blooms. Algae removal or aeration addresses conditions after blooms begin.'
      }]
    },
    {
      id: 'A-ecology-09', skill: 'SB5e', dok: 2,
      stimulus: {
        caption: 'Water temperature and survival of two native aquatic insects',
        headers: ['Temperature (°C)', 'Species R survival (%)', 'Species S survival (%)'],
        rows: [[15, 90, 63], [19, 88, 79], [23, 50, 81], [27, 18, 67]]
      },
      parts: [{
        prompt: 'If summer water temperature rises from 19°C to 27°C, which change is best supported by these survival data?',
        options: ['Survival decreases by a similar amount for both insects.', 'Species R becomes less likely to survive than Species S.', 'Species R remains the more likely survivor because it did well at 15°C.', 'Species S survives best at 27°C because it tolerates the higher temperature.'],
        key: 1, why: 'At 27°C, 18% of R and 67% of S survived. Tolerating the warmer condition does not mean S survived best there.'
      }]
    },
    {
      id: 'A-ecology-10', skill: 'SB5e', dok: 2,
      parts: [{
        prompt: 'A wetland plant survives at soil pH 5 to 8 but sets seed only at pH 6 to 7. The pH of an isolated wetland settles at 5.5 and other factors stay constant. Which outcome is most likely?',
        options: ['Existing adult plants immediately die, but new seedlings thrive.', 'The plant produces more seeds because the new pH is within its survival range.', 'Adults can persist at first, while the lack of new seedlings threatens the population over time.', 'The population stays equally stable because plants that survive always produce seeds.'],
        key: 2, why: 'The new pH permits survival but is outside the seed-production range. Without recruitment, the population can decline as adults die.'
      }]
    }
  ],
  B: [
    {
      id: 'B-ecology-01', skill: 'SB5a', dok: 2,
      stimulus: {
        caption: 'Juvenile survival in matched grassland enclosures',
        headers: ['Added resource', 'Juvenile voles at start', 'Juvenile voles alive after 3 weeks'],
        rows: [['Food only', 24, 9], ['Dense grass cover only', 24, 19], ['Food and dense grass cover', 24, 20], ['Neither', 24, 8]]
      },
      parts: [{
        prompt: 'Which factor most clearly limited juvenile vole survival during the study?',
        options: ['Food, because voles in the combined treatment survived best.', 'Starting population size, because survival was highest in the largest groups.', 'Food and grass cover equally, because both were added to one enclosure.', 'Shelter provided by grass cover, because adding cover improved survival regardless of food.'],
        key: 3, why: 'Adding cover strongly increased survival in both comparisons. Adding food without cover barely changed the outcome.'
      }]
    },
    {
      id: 'B-ecology-02', skill: 'SB5a', dok: 2,
      parts: [{
        prompt: 'A reef loses most of its grazing parrotfish. Algae cover expands, and the number of young corals falls even though water temperature stays steady. Which explanation best accounts for these observations?',
        options: ['Fewer grazers leave more algae to occupy surfaces where young corals could settle.', 'The disappearance of grazers directly lowers the amount of sunlight reaching the reef.', 'Algae cover increases because algae depend on parrotfish to obtain nutrients.', 'Young corals no longer have enough parrotfish to use as their main food source.'],
        key: 0, why: 'Parrotfish graze algae. With less grazing, algae can occupy more reef surface and leave fewer sites for young corals.'
      }]
    },
    {
      id: 'B-ecology-03', skill: 'SB5b', dok: 2,
      stimulus: {chart:true, 
        caption: 'Energy in an estuary food chain',
        headers: ['Organism', 'Stored energy (kJ per square meter)'],
        rows: [['Algae', 7200], ['Grazing snails', 810], ['Snail-eating crabs', 54]]
      },
      parts: [{
        prompt: 'About what fraction of the snails’ stored energy is present in the crabs’ biomass?',
        options: ['Less than 1%', 'About 11%', 'About 7%', 'About 93%'],
        key: 2, why: 'The crabs have 54 kJ for each 810 kJ at the snail level. That is about 6.7%.'
      }]
    },
    {
      id: 'B-ecology-04', skill: 'SB5b', dok: 1,
      parts: [{
        prompt: 'Which process moves carbon from the atmosphere into the living tissue at the base of a land food web?',
        options: ['Respiration by animals', 'Photosynthesis by plants', 'Decomposition by fungi', 'Consumption by herbivores'],
        key: 1, why: 'Photosynthesis uses carbon dioxide to build sugars. Carbon then passes to other organisms when they eat living material.'
      }]
    },
    {
      id: 'B-ecology-05', skill: 'SB5c', dok: 3, type: 'pair',
      stimulus: {
        caption: 'Recovery at estuary sites after an unusually cold winter',
        headers: ['Site condition', 'Percent plant cover before winter', 'Cover 1 month later', 'Cover 12 months later', 'Dominant vegetation before and 12 months after'],
        rows: [['Cold-exposed', 70, 22, 69, 'Seagrass before; macroalgae after'], ['Sheltered comparison', 72, 71, 72, 'Seagrass both times']]
      },
      parts: [
        {
          prompt: 'Which interpretation accounts for both measures at the cold-exposed sites?',
          options: ['The plant community returned to its original state because total cover recovered.', 'Cold exposure permanently prevented any vegetation from growing.', 'The effect appears limited to the sites that were sheltered from the cold.', 'Total cover nearly recovered, but a change in dominant vegetation shows the community still differed.'],
          key: 3, why: 'The area covered by vegetation recovered. The organism covering most of it changed, so the original community was not fully restored.'
        },
        {
          prompt: 'Which follow-up would help distinguish a temporary change from a lasting shift at those sites?',
          options: ['Track cover of seagrass and macroalgae separately at both types of site over several seasons.', 'Measure overall plant cover once at only the sheltered comparison sites.', 'Compare the area of the original sites using aerial maps without identifying vegetation.', 'Estimate the lowest temperature during the past winter using a regional weather record.'],
          key: 0, why: 'Tracking each group through time shows whether seagrass regains dominance. The sheltered sites help separate recovery from changes affecting the whole estuary.'
        }
      ]
    },
    {
      id: 'B-ecology-06', skill: 'SB5c', dok: 2,
      parts: [{
        prompt: 'A storm breaks many tree trunks in a forest. Roots, leaf litter, and soil remain. Which pattern would show the beginning of secondary succession?',
        options: ['Lichens first make soil on bare bedrock across the site.', 'Young shade-tolerant trees immediately replace all the broken adults.', 'Light-demanding pioneer plants grow in newly lit gaps while some species persist under remaining trees.', 'Plants decline at the same rate in the open gaps and in the undisturbed canopy.'],
        key: 2, why: 'The intact soil and surviving vegetation allow regeneration. Newly open gaps provide light for pioneer plants.'
      }]
    },
    {
      id: 'B-ecology-07', skill: 'SB5d', dok: 3, type: 'dropdown',
      stimulus: {
        caption: 'Trial of visitor paths on beaches used by nesting shorebirds',
        headers: ['Traffic plan', 'Hatch rate before the plan', 'Hatch rate during the plan'],
        rows: [['Visitors routed behind dunes', '52%', '68%'], ['Visitors use marked path near nests', '53%', '54%'], ['No visitor traffic change', '52%', '51%']]
      },
      parts: [
        {
          prompt: 'Which action best balances visitor access with hatch rates in this trial?',
          options: ['Remove all paths because the study measured hatch rates only.', 'Keep the visitor path behind the dunes, away from nesting areas.', 'Place the marked path closer to nests so visitors stay together.', 'Leave traffic unchanged because all beaches had similar hatch rates before the plans.'],
          key: 1, why: 'The behind-dune route still permits visitor access. It had the largest gain in hatch rate while the unchanged beaches had a small decline.'
        },
        {
          prompt: 'Which follow-up would test whether the path plan consistently improves nesting success?',
          options: ['Count the number of signs installed on each beach after the trial.', 'Collect visitor opinions about the view from the path once each year.', 'Measure only the hatch rates at behind-dune beaches during the next season.', 'Compare hatch rates and visitor traffic at matched route and comparison beaches across multiple seasons.'],
          key: 3, why: 'Repeated measurements of nesting success and traffic across matched beaches can test whether the observed effect repeats across seasons.'
        }
      ]
    },
    {
      id: 'B-ecology-08', skill: 'SB5d', dok: 2,
      parts: [{
        prompt: 'Road salt drains into a freshwater marsh after snowstorms. Which change would most directly address the cause of rising salt concentrations?',
        options: ['Calibrate applicators to use the minimum effective amount of road salt.', 'Stock downstream ponds with a fish species that can tolerate more salt.', 'Monitor the marsh only during the warmest part of summer.', 'Increase aeration where plants have died after runoff events.'],
        key: 0, why: 'Applying less salt reduces the material available to wash into the marsh. Monitoring or treating consequences does not reduce the salt source.'
      }]
    },
    {
      id: 'B-ecology-09', skill: 'SB5e', dok: 2,
      stimulus: {
        caption: 'Survival of two native wetland plants at four salt levels',
        headers: ['Salt concentration (g/L)', 'Species M survival (%)', 'Species N survival (%)'],
        rows: [[1, 92, 70], [4, 85, 74], [8, 47, 78], [12, 13, 64]]
      },
      parts: [{
        prompt: 'A flooded wetland shifts from 4 to 12 grams of salt per liter. Which prediction is supported?',
        options: ['Species M survival stays higher because M does better at 4 grams per liter.', 'Species N survival increases to its highest measured value.', 'Species N is more likely than Species M to survive the new condition.', 'Both species lose the same proportion of survivors as salinity rises.'],
        key: 2, why: 'At 12 grams per liter, 64% of N survived compared with 13% of M. The survival advantage switches between 4 and 12 grams per liter.'
      }]
    },
    {
      id: 'B-ecology-10', skill: 'SB5e', dok: 2,
      parts: [{
        prompt: 'A reef fish survives at 18°C to 30°C but produces surviving young only at 21°C to 27°C. If the water remains at 29°C, what is the most likely initial population effect?',
        options: ['Adult survival and offspring survival both increase.', 'Adults can remain while the number of young joining the population declines.', 'Adults die immediately while the number of surviving young increases.', 'The number of young remains steady because the temperature allows adult survival.'],
        key: 1, why: 'The new temperature is in the adult survival range but above the range for successful recruitment.'
      }]
    }
  ]
};
