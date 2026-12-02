(window.EOC_PRACTICE_BANK ??= {}).genetics = {
  A: [
    {
      id:'A-genetics-01', skill:'SB2a', dok:2,
      stimulus:{caption:'Part of a plant DNA template reads 3′-TAC CTT-5′. The ribosome reads this part of the RNA in the 5′ to 3′ direction.',headers:['RNA codon','Amino acid'],rows:[['AUG','Methionine'],['GAA','Glutamate'],['UAC','Tyrosine'],['CUU','Leucine']]},
      parts:[{
        prompt:'Which path shows how the template can specify the order of two amino acids?',
        options:['Copy UAC CUU into mRNA, then join tyrosine followed by leucine.','Read AUG GAA in reverse order, then join glutamate followed by methionine.','Transcribe AUG GAA into mRNA, then join methionine followed by glutamate.','Pair TAC CTT directly with a ribosome, then join tyrosine followed by methionine.'],
        key:2, why:'The RNA is complementary to the DNA template. The ribosome reads AUG first and GAA second, so methionine precedes glutamate.'
      }]
    },
    {
      id:'A-genetics-02', skill:'SB2b', dok:2,
      stimulus:{caption:'A model shows marker order on a pair of homologous chromosomes before meiosis and on two of the resulting chromosomes.',headers:['Stage','First chromosome','Second chromosome'],rows:[['Before meiosis','P Q R S','p q r s'],['After meiosis','P Q r s','p q R S']]},
      parts:[{
        prompt:'Which event explains the two new marker combinations?',
        options:['Matching segments were exchanged between homologous chromosomes.','Both homologous chromosomes moved together to the same daughter cell.','A copy of the final two markers was deleted from each chromosome.','The two chromosomes stayed intact and separated into different daughter cells.'],
        key:0, why:'Each resulting chromosome carries the first two markers from one homolog and the last two from the other. That reciprocal pattern fits crossing over.'
      }]
    },
    {
      id:'A-genetics-03', skill:'SB2c', dok:2,
      parts:[{
        prompt:'A ranger compares wood recovered from a truck with DNA from a protected tree. Their profiles agree at the markers tested. What question would best help a reviewer judge how strongly the match identifies the source tree?',
        options:['How many days passed between cutting the wood and comparing samples?','How many branches was the protected tree growing when the wood was recovered?','How many grams of wood were removed from the truck before testing?','How common is that marker pattern among other trees in the area?'],
        key:3, why:'The match is less useful for identifying one tree if many local trees have the same profile.'
      }]
    },
    {
      id:'A-genetics-04', skill:'SB3a', dok:2,
      stimulus:{caption:'Gametes were counted from a model organism with genotype RrTt. The R and T genes are on different chromosomes.',headers:['Gamete type','RT','Rt','rT','rt'],rows:[['Number counted','51','48','52','49']]},
      parts:[{
        prompt:'Which question could students investigate with these counts?',
        options:['Does fertilization change the number of chromosomes carried by one gamete?','Are the alleles of one gene about equally likely to occur with either allele of the other gene?','Does the T allele change how much protein the R allele produces?','Do the four gamete types differ in their ability to become offspring after fertilization?'],
        key:1, why:'All four combinations appear at similar rates. This lets students test whether separation of the alleles of one gene is independent of separation of the alleles of the other.'
      }]
    },
    {
      id:'A-genetics-05', skill:'SB3b', dok:3, type:'pair',
      stimulus:{caption:'A class grows flowers from the same stock under matched conditions. Pale-purple petals are evenly colored. The class compares an intermediate-phenotype model with a simple dominant-and-recessive model.',headers:['Cross','Deep purple','Pale purple','White'],rows:[['True-breeding deep purple × true-breeding white','0','48','0'],['Pale purple × pale purple','23','46','27']]},
      parts:[
        {
          prompt:'Which model best explains both crosses?',
          options:['The white allele is dominant, and pale flowers carry two white alleles.','Purple is dominant, and pale flowers carry two purple alleles.','Both alleles appear as separate deep-purple and white patches on each pale petal.','The heterozygotes have an intermediate color, and each pure line contributes one allele.'],
          key:3, why:'All offspring from the two pure lines share an intermediate phenotype. Crossing those heterozygotes gives a distribution close to one deep purple, two pale purple, and one white.'
        },
        {
          prompt:'Cross a pale-purple plant with a true-breeding white plant. Both are Hh for hairy leaves, and the leaf gene assorts independently of the color gene. Hairy leaves show in HH and Hh. What fraction of all offspring should be both pale purple and hairy?',
          options:['3/8 of all offspring','1/8 of all offspring','1/2 of all offspring','3/4 of all offspring'],
          key:0, why:'The color cross predicts 1/2 pale-purple offspring. Hh × Hh predicts 3/4 hairy offspring. Multiply the independent chances to get 3/8 of all offspring.'
        }
      ]
    },
    {
      id:'A-genetics-06', skill:'SB3c', dok:2,
      stimulus:{caption:'Matched groups of a grass species establish new plants through runners (asexual) or seeds (sexual). Both groups start with 30 parents. Counts are measured after the same amount of time.',headers:['Growing conditions','Plants from runners','Plants from seeds'],rows:[['Open ground with regular watering','92','53'],['Same ground with longer gaps between watering','38','44']]},
      parts:[{
        prompt:'Which conclusion compares runners and seeds under both watering schedules?',
        options:['Runners produced more new plants under both conditions tested.','Seeds produced more new plants under both conditions tested.','The runner group established more with regular watering, while the seed group established more with longer gaps.','Longer gaps reduced the seed group’s count more than the runner group’s count.'],
        key:2, why:'Runners outnumber seeds 92 to 53 with regular watering, but seeds outnumber runners 44 to 38 with longer gaps. The better-performing method depended on the conditions.'
      }]
    },
    {
      id:'A-genetics-07', skill:'SB2a', dok:1,
      parts:[{
        prompt:'What property of DNA allows each original strand to guide the formation of its partner during replication?',
        options:['The strand stores the amino acid sequence of each protein directly.','Each base on the original strand pairs with a specific complementary base.','The sugar backbone determines which gene is translated first.','Each original strand pairs only with a strand containing the same sequence.'],
        key:1, why:'Complementary base pairing lets the order of bases on an existing DNA strand determine the order of bases on a new strand.'
      }]
    },
    {
      id:'A-genetics-08', skill:'SB2c', dok:3, type:'multi',
      stimulus:{caption:'A youth program proposes testing plant DNA to trace seed shipments labeled as a rare native variety. The program also plans to publish the test result with each participating family’s home location. The test gives one of two results, target or other. The report lists its results for two groups of known samples.',headers:['Known sample','Correctly identified','Total tested'],rows:[['Target variety','24','24'],['One related variety','18','24']]},
      parts:[{
        prompt:'The program argues it is ready to publish because it identified every target sample. The review panel is evaluating whether the test reliably distinguishes varieties and whether participants’ home locations should be disclosed. Select the two questions the panel should ask first.',
        options:['How often does the test misidentify samples from other closely related varieties?','If the already correctly identified target samples were tested again, would they still receive a target result?','Would readers find it easier to see the results on a map than in a table with home locations?','Can the findings be shared without publishing the families’ home locations?'],
        key:[0,3], why:'Tests of additional related varieties address false matches. Withholding home locations addresses participant privacy while allowing aggregate findings to be shared.'
      }]
    },
    {
      id:'A-genetics-09', skill:'SB2b', dok:2,
      stimulus:{caption:'Researchers compare a short DNA region in a plant and its offspring. They find a change in a petal sample, while the samples taken from the plant’s pollen and observed offspring match the original region.',headers:['Sample','Observed DNA marker'],rows:[['Original marker','A'],['Petal tissue','G'],['Pollen sampled','A'],['Observed offspring','A']]},
      parts:[{
        prompt:'Which conclusion fits the evidence best?',
        options:['The change was detected in petal tissue, and the sampled offspring provide no evidence it was inherited.','The change became more frequent in offspring because pollen retained the original marker.','The change was inherited because the petal sample and the offspring came from the same plant line.','The petal and pollen markers show that all reproductive cells carried both versions.'],
        key:0, why:'A change in a petal cell need not be present in gametes. Neither the pollen sampled nor the observed offspring carried the G marker.'
      }]
    }
  ],
  B: [
    {
      id:'B-genetics-01', skill:'SB2a', dok:2,
      stimulus:{caption:'Part of a fish DNA template reads 3′-CAA GGC-5′. The ribosome reads this part of the RNA in the 5′ to 3′ direction.',headers:['RNA codon','Amino acid'],rows:[['GUU','Valine'],['CCG','Proline'],['CAA','Glutamine'],['GGC','Glycine']]},
      parts:[{
        prompt:'Which path uses transcription and translation to predict the amino acid order?',
        options:['Use CAA GGC in the RNA, then join glutamine followed by glycine.','Make GUU CCG in the RNA, then join valine followed by proline.','Make GUU CCG in the RNA, then join proline followed by valine.','Read CAA directly from DNA, then read CCG from RNA to finish the protein.'],
        key:1, why:'The RNA sequence is complementary to the template. A ribosome reads GUU before CCG, so valine comes before proline.'
      }]
    },
    {
      id:'B-genetics-02', skill:'SB2b', dok:2,
      stimulus:{caption:'A model follows chromosomes in a plant cell through meiosis. Twelve chromosomes are present in the original cell. A marked homologous pair has colors red and blue.',headers:['Resulting gamete','Chromosomes','Marked chromosomes present'],rows:[['1','7','Red and blue'],['2','7','Red and blue'],['3','5','Neither'],['4','5','Neither']]},
      parts:[{
        prompt:'What event in this model explains the distribution of the marked chromosomes?',
        options:['Only one of four gametes lost a small DNA segment during copying.','Matching segments crossed over, and normal chromosome separation followed.','One marked chromosome entered each cell during the first meiotic division.','The marked homologs moved into the same cell during the first meiotic division.'],
        key:3, why:'Two gametes have both homologs and the others have neither. This pattern fits nondisjunction of the homologs in meiosis I.'
      }]
    },
    {
      id:'B-genetics-03', skill:'SB2c', dok:2,
      parts:[{
        prompt:'A seed cooperative uses a DNA test to check whether a shipment matches its advertised crop variety. What question would most directly help the cooperative tell whether the test can distinguish that variety from others?',
        options:['How often does the test report a match when given seeds of other similar varieties?','How often do suppliers package different varieties on the same shipping day?','How many purchase orders list the advertised variety during a growing season?','How many seeds of the advertised variety can germinate after storage?'],
        key:0, why:'Testing other similar varieties reveals whether a sample could receive a false match, which limits how confidently the test identifies the advertised variety.'
      }]
    },
    {
      id:'B-genetics-04', skill:'SB3a', dok:2,
      stimulus:{caption:'A model compares egg cells from two populations with genotype DdEe. Students recorded both alleles in each egg. For the control, the two genes were on different chromosomes.',headers:['Group','DE','De','dE','de'],rows:[['Control','26','24','25','25'],['Second group','43','7','8','42']]},
      parts:[{
        prompt:'Which question best follows from comparing the two sets of egg cells?',
        options:['Do the two groups have different numbers of eggs in the samples?','Does fertilization cause more eggs to carry a dominant D allele?','Does gene location affect whether the alleles from the two genes assort independently?','Does one allele make eggs bigger even when the number of chromosomes stays the same?'],
        key:2, why:'The control is close to equal for all four combinations, while two combinations dominate the second group. Checking where the genes are located could explain why the second group differs.'
      }]
    },
    {
      id:'B-genetics-05', skill:'SB3b', dok:3, type:'pair',
      stimulus:{caption:'A classroom bird model uses feather-color alleles. At close range, the feathers scored as black and white show both colors in distinct regions. The trials compare birds raised under the same conditions.',headers:['Cross','All black','Black and white','All white'],rows:[['True-breeding black × true-breeding white','0','52','0'],['Black-and-white × black-and-white','26','51','23']]},
      parts:[
        {
          prompt:'Which model uses both the close-range observations and the two crosses to explain the results?',
          options:['Both alleles are expressed in heterozygotes, so both colors are visible.','Heterozygotes show a uniform gray color, with neither original color visible.','Only the black allele is expressed, so heterozygotes resemble the true-breeding black line.','Color comes from rearing conditions rather than allele pairs inherited from parents.'],
          key:0, why:'The pure-line cross produces heterozygotes with both colors in separate regions. The second cross is near the one-to-two-to-one pattern expected from two heterozygous parents.'
        },
        {
          prompt:'Cross a black-and-white bird with a true-breeding black bird. The parents are Tt and tt for an independently assorting feather-length gene. Long feathers show in TT and Tt. What fraction of all offspring should have both colors and long feathers?',
          options:['1/2 of all offspring','1/8 of all offspring','1/4 of all offspring','3/4 of all offspring'],
          key:2, why:'The color cross predicts 1/2 black-and-white offspring. Tt × tt predicts 1/2 long-feathered offspring. Multiply the independent chances to get 1/4 of all offspring.'
        }
      ]
    },
    {
      id:'B-genetics-06', skill:'SB3c', dok:2,
      stimulus:{caption:'Matched groups of a flowering wetland plant establish new plants from vegetative fragments (asexual) or seeds (sexual). Each group starts with 40 parents and is observed for the same interval.',headers:['Growing conditions','Plants from fragments','Plants from seeds'],rows:[['Shallow water stays at the same level','78','59'],['Water level rises and falls each week','31','46']]},
      parts:[{
        prompt:'Which claim about seed and fragment reproduction is supported across both wetland conditions?',
        options:['Seeds produced more new plants than fragments at both water levels.','Fragments produced more new plants than seeds at both water levels.','Changing water levels reduced the seed group’s count more than the fragment group’s count.','Fragments produced more new plants in stable water, and seeds produced more when water levels changed.'],
        key:3, why:'Fragments outnumber seeds 78 to 59 in stable water, while seeds outnumber fragments 46 to 31 when the water level changes.'
      }]
    },
    {
      id:'B-genetics-07', skill:'SB2a', dok:1,
      parts:[{
        prompt:'Which model describes the two DNA molecules immediately after an ordinary round of replication?',
        options:['Each molecule contains one original strand and one newly copied strand.','One molecule has both original strands, and the other has both new strands.','Each molecule contains a new RNA strand paired with an original DNA strand.','Each molecule contains two original strands taken from different chromosomes.'],
        key:0, why:'Each parental DNA strand acts as a template for one new strand. Each completed double helix contains one old strand and one new strand.'
      }]
    },
    {
      id:'B-genetics-08', skill:'SB2c', dok:3, type:'dropdown',
      stimulus:{caption:'A cooperative considers buying a DNA test to label dried grains by their declared variety. The test reports either target or other. The report would name the farms submitting samples and could identify which farms used seed that differed from the label.',headers:['Known sample','Correctly identified','Total tested'],rows:[['Target grains from one farm','25','25'],['Grains of another variety','16','25']]},
      parts:[
        {
          prompt:'The developer cites the 25 correct identifications as evidence that the test is ready. Which additional result would best address the weakness shown by the other row?',
          options:['Correct-identification rates from blinded target samples at more farms','False-match rates from blinded samples of several similar varieties','Correct-identification rates from storing target samples for different times'],
          key:1, why:'A broader blinded test would show how often similar varieties could be mistaken for the target across a more representative sample.'
        },
        {
          prompt:'Which information is most important in deciding whether the public report should name the participating farms?',
          options:['Whether stakeholders prefer results summarized by crop variety','Whether existing private records identify the seed supplier for most samples','Whether farms agreed to be named and how public identification could affect them'],
          key:2, why:'Consent and the consequences of identification are relevant ethical considerations when publishing results that could affect the farms.'
        }
      ]
    },
    {
      id:'B-genetics-09', skill:'SB2b', dok:2,
      stimulus:{caption:'A genetic marker detected in adult leaf tissue may or may not be heritable. Investigators compare it with the marker in pollen and in seedlings from crosses to a plant that carries only the original marker.',headers:['Sample','Marker found'],rows:[['Unchanged reference plant','Original only'],['Leaf from test plant','Changed detected'],['Pollen from test plant','Changed in some pollen grains'],['Seedlings from the cross','Changed in some seedlings']]},
      parts:[{
        prompt:'Which observation best supports the conclusion that the changed marker could be inherited?',
        options:['The reference plant repeatedly showed the original marker in its leaves.','The changed marker occurred in pollen from the test plant and in seedlings from the cross.','The test plant had the changed marker when its adult leaf was first tested.','Some pollen grains carried the changed marker, so the parent had no original marker in any cell.'],
        key:1, why:'The changed marker was present in a reproductive cell type and in resulting offspring. The unchanged partner could not have supplied it.'
      }]
    }
  ]
};
