window.EOC_BETWEEN = {
  directions:'Start with the evidence in the table. Choose a claim, then choose the observation that supports it. Write one or two sentences explaining the connection. Compare your explanation before you move on.',
  cases:{
    SB3b:{
      title:'Inheritance patterns',
      caseTitle:'Two bands in one petal',
      intro:'Two pure-breeding flower lines make different forms of a petal protein. A growth room team crosses the lines and uses a band test to tell the protein forms apart. A band is evidence that the corresponding protein form was made. All plants grew under the same conditions.',
      table:{caption:'Protein band test',headers:['Plant group','Band R','Band W'],
        rows:[['Pure-breeding R line','Present','Absent'],['Pure-breeding W line','Absent','Present'],['First-generation offspring','Present','Present']]},
      checkpoint:{
        claim:{question:'Which model best explains the test results from the first-generation offspring?',answer:1,options:[
          {label:'One allele is completely dominant and only its protein form is made.',hint:'Check which forms actually appear in the offspring row. Could one form alone account for both observations?'},
          {label:'Both alleles are expressed, so the offspring make both forms of the protein.'},
          {label:'The two alleles blend to make a single intermediate protein form.',hint:'A single intermediate product would show a different pattern from two separate bands matching the parents.'},
        ]},
        evidence:{question:'Which evidence best supports that model?',answer:2,options:[
          {label:'All groups grew in the same room and received the same light.',hint:'That establishes a fair comparison. Which result shows what proteins the offspring actually made?'},
          {label:'Each pure-breeding line produced one band in its own sample.',hint:'The parent rows identify the bands. Look at the row that tells you whether the offspring produced one form or both.'},
          {label:'The offspring had both separate bands, and each matched a band from one of the pure-breeding parent lines.'},
        ]},
      },
      writing:'Use the offspring row to explain why expression of both alleles fits better than a single blended protein.',
      example:'The offspring showed band R and band W, each matching one parent line. A single blended protein would not explain two separate parent bands. Both alleles were expressed, which fits codominance.',
      check:'Did you name both separate bands and explain why a single blended protein would predict a different result?',
    },
    SB4c:{
      title:'Viruses versus cells',
      caseTitle:'Where did the new particles come from?',
      intro:'In this model, a science team counts the same virus particles in three conditions. All three begin with the same particle count. Cell-free liquid contains nutrients but no cells. Assume the living algae are the host cells.',
      table:{caption:'Virus particle counts in the model',headers:['Condition','Start','Later'],
        rows:[['Nutrient liquid with no cells',100,98],['Liquid with dead algal cells',100,101],['Liquid with living algal cells',100,920]]},
      checkpoint:{
        claim:{question:'Which explanation best fits the differences among all three conditions?',answer:2,options:[
          {label:'Nutrients in the liquid supply everything the virus needs to reproduce independently.',hint:'Compare the nutrient liquid with and without living algae. Which condition shows a large increase?'},
          {label:'The virus reproduced equally well around living cells and dead cells.',hint:'Compare the changes from the same starting count. Which of the two algae rows shows new particles?'},
          {label:'The virus used machinery in living host cells to make new virus particles.'},
        ]},
        evidence:{question:'Which evidence most directly distinguishes that explanation from the claim that nutrients alone were enough?',answer:0,options:[
          {label:'With living algae, the count rose from 100 to 920. In the nutrient liquid with no cells, it stayed close to 100.'},
          {label:'The three conditions each began with the same particle count.',hint:'Matching starting counts makes the test fair. Look for what changed in one condition and stayed nearly the same in another.'},
          {label:'The count in dead algal cells was slightly higher later than it was at the start.',hint:'A change of one particle is small compared with the change in the living-cell row. Compare the living-cell and no-cell conditions directly.'},
        ]},
      },
      writing:'Use two rows to explain why a virus carrying genetic material still depends on living host cells for reproduction.',
      example:'The particle count climbed to 920 with living algae but stayed near 100 in nutrient liquid without cells. The virus carries genetic information, but it depends on machinery in living host cells to make new copies.',
      check:'Did you compare living cells with the no-cell condition and connect the different outcomes to host-cell machinery?',
    },
    SB6e:{
      title:'How resistance spreads',
      caseTitle:'A change across generations',
      intro:'A garden slug model compares two populations. Only one population experiences a repeated control treatment. At the start and after four generations, separate samples of descendants from each group face the same trial exposure. The descendants grow in the same conditions before that trial.',
      table:{caption:'Percent of descendants that survive the same trial exposure',headers:['Source population','Before repeated exposure','After four generations'],
        rows:[['Repeated-treatment group','12%','68%'],['Comparison group with no repeated treatment','13%','14%']]},
      checkpoint:{
        claim:{question:'Which model best explains the pattern over generations?',answer:0,options:[
          {label:'Some slugs already had inherited traits that helped them survive. Survivors left more descendants with those traits.'},
          {label:'Each slug learned to survive the treatment and passed that learned behavior to its offspring.',hint:'Some descendants could already survive at the start. The later trial uses descendants raised under common conditions.'},
          {label:'The treatment immediately gave every slug an inherited resistance trait.',hint:'Compare the starting survival rate and the last rate. Does the table show that all slugs changed at once?'},
        ]},
        evidence:{question:'Which comparison most strongly supports a change in the repeated-treatment population across generations?',answer:1,options:[
          {label:'Before repeated exposure, survival was about the same in the two groups.',hint:'The similar start is useful for comparison. Add evidence about what happened in both populations over time.'},
          {label:'Survival rose from 12% to 68% in the repeated-treatment group, while the comparison stayed near 13%.'},
          {label:'Some slugs from the comparison population survived both trial exposures.',hint:'That shows some initial variation. Use the two trends to identify which population changed much more.'},
        ]},
      },
      writing:'Use the starting and later results to explain how inherited resistance became more common in one population.',
      example:'Some descendants already survived at the start, so variation was present before repeated treatment. Survival rose from 12 to 68 percent in the treated group and stayed near 13 percent in the comparison. Survivors with inherited resistance left more descendants, making the trait more common.',
      check:'Did you identify the initial variation, compare the two population trends, and explain how survivors passed on the trait?',
    },
  },
};
