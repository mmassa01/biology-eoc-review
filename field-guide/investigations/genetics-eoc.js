window.EOC_CHAPTERS ??= {};
window.EOC_CHAPTERS.genetics = [
  {
    id:'gene',
    title:'From DNA to a Flower Color',
    question:'How could a change in DNA change a flower’s color?',
    standards:['SB2a','SB2b'],
    opening:'A greenhouse has two flower colors. Compare two model gene records and trace what changes between DNA, messenger RNA, and a pigment-pathway protein.',
    film:{visual:'plant',description:'Hand-pollination footage opens the case. The model then traces the same three-base region from DNA to messenger RNA to an amino acid. The reference and one changed sequence both specify alanine. Another changed sequence specifies valine. The lab records add the pigment readings.',
      text:'Look at the flower. Color depends in part on proteins that help make pigments. During transcription, a cell makes an RNA copy using DNA as a template. During translation, a ribosome reads the RNA to build a protein. Compare a reference gene with one changed version. Follow the same spot through both RNA and protein before you use the pigment readings.'},
    lab:{
      directions:'Read the DNA coding strand from left to right. The RNA matches the coding strand except that U replaces T. The displayed protein fragment uses the standard code. These short fragments and pigment readings are an instructional model.',
      headers:['Model flower','DNA coding strand fragment','mRNA fragment','Protein fragment','Pigment signal'],
      runs:[
        {id:'reference',label:'Read the reference sequence',rows:[['Reference','TAT GCT GAA','UAU GCU GAA','Tyr, Ala, Glu','High']]},
        {id:'change',label:'Read the changed sequence',rows:[['Changed','TAT GTT GAA','UAU GUU GAA','Tyr, Val, Glu','Low']]},
        {id:'same',label:'Read a different one-base change',rows:[['Same amino acids','TAT GCC GAA','UAU GCC GAA','Tyr, Ala, Glu','High']]},
      ],
    },
    checkpoint:{
      claim:{question:'What does this comparison support?',options:[
        {label:'Every DNA base change alters the amino acid sequence, even when the pigment readings appear the same.',hint:'Compare the reference and the third record. Both protein fragments are identical even though the middle base group differs.'},
        {label:'A DNA change can change an amino acid and be associated with a different pigment result.'},
        {label:'The flower pigment changes first and rewrites the DNA codons, which are then copied into RNA.',hint:'Follow the information from DNA to RNA to protein, then look at the pigment result.'},
      ],answer:1},
      evidence:{question:'Which evidence connects the DNA change to the protein change?',options:[
        {label:'The first RNA codon was UAU in both records, and tyrosine remained first in both protein fragments.',hint:'That region stayed the same. Find the changed DNA group, its RNA codon, and its amino acid.'},
        {label:'The pigment signal was high in the reference flower and low in the changed flower after translation.',hint:'That describes the phenotype. Trace what changed in the sequence before the phenotype.'},
        {label:'GCT became GTT in DNA, GCU became GUU in RNA, and alanine became valine in the protein fragment.'},
      ],answer:2},
    },
    transfer:{question:'A fruit plant has a one-base change in its DNA. The changed mRNA codon still specifies the original amino acid. What can you infer about this protein fragment?',options:[
      {label:'That amino acid stayed the same even though the DNA base changed.'},
      {label:'Translation must stop at that codon.',hint:'The question says the codon still specifies an amino acid. Compare the old amino acid with the newly specified one.'},
      {label:'The ribosome will replace the changed base in the DNA.',hint:'The ribosome reads RNA during translation. It does not change the DNA in this situation.'},
    ],answer:0,takeaway:'DNA changes can alter an amino acid, leave it the same, or have other effects. Trace the actual RNA and protein evidence before inferring a trait change.'},
    sources:[{title:'NCBI, the standard genetic code',url:'https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi'},{title:'GaDOE Biology teacher notes, SB2',url:'https://inspire.gadoe.org/user-files/9391da0f-5dd6-4e64-8075-9bab16f9cf44.pdf'}],
  },
  {
    id:'meiosis',
    title:'Follow an Allele into a Seed',
    question:'Why can offspring from the same two parents inherit different allele combinations?',
    standards:['SB3a','SB3b','SB3c'],
    opening:'After the greenhouse mystery, track two genes through gamete formation and compare the expected offspring with the outcome of a cloning model.',
    film:{visual:'pea',description:'A close-up shows a brush moving pollen between flowers. The model then separates two different chromosome pairs in an AaBb parent to show AB, Ab, aB and ab gametes. It compares gamete combinations with copying the parent in a cloning model.',
      text:'A brush moves pollen between flowers. Inside each parent, meiosis creates cells with one allele for each gene. When genes assort independently, a parent carrying two different alleles at each gene can make several combinations. Follow the alleles into gametes, then compare what happens after fertilization and after cloning.'},
    lab:{
      directions:'Compare two models for a parent with genotype AaBb. The genes in this simulation assort independently. An aabb tester contributes only ab in the sexual cross.',
      headers:['Model','Parent contribution','Offspring genotype possibilities'],
      runs:[
        {id:'sexual',label:'Combine gametes with the tester',rows:[['Sexual cross','AB + ab','AaBb'],['Sexual cross','Ab + ab','Aabb'],['Sexual cross','aB + ab','aaBb'],['Sexual cross','ab + ab','aabb']]},
        {id:'asexual',label:'Copy the parent without fertilization',rows:[['Cloning model','AaBb copied','AaBb, assuming no new mutation']]},
      ],
    },
    checkpoint:{
      claim:{question:'Which model explains why siblings in this cross can have different combinations?',options:[
        {label:'Meiosis and fertilization combine different gametes, giving several genotype possibilities.'},
        {label:'The cloning model uses one gamete from each parent to make offspring with new genotype combinations.',hint:'Check the cloning record. No gametes are combined in that setup.'},
        {label:'The aabb tester makes four kinds of gametes, which combine with one kind from the AaBb parent.',hint:'Both allele pairs in the tester are identical. Compare which parent supplies the different combinations.'},
      ],answer:0},
      evidence:{question:'Which comparison supports that explanation?',options:[
        {label:'The sexual cross uses an AaBb parent and an aabb tester, and the cloning model starts with AaBb as well.',hint:'That is a matched starting condition. Compare what the models can produce.'},
        {label:'The sexual cross can produce AaBb, Aabb, aaBb, or aabb. Cloning produces AaBb in this model.'},
        {label:'An AB gamete from the first parent joined an ab gamete from the tester in the row that produced AaBb.',hint:'A single outcome does not demonstrate variation. Compare the full set of outcomes.'},
      ],answer:1},
    },
    transfer:{question:'For two other independently assorting genes, what can an RrTt parent pass in a single gamete?',options:[
      {label:'RrTt',hint:'A gamete contains one allele of each gene, not both pairs.'},
      {label:'Rr',hint:'That contains two alleles for the first gene and none for the second.'},
      {label:'Rt'},
    ],answer:2,takeaway:'One gamete carries one allele at each gene. Independently assorting genes can give different combinations, and fertilization combines contributions from both parents.'},
    sources:[{title:'GaDOE Biology teacher notes, SB3',url:'https://inspire.gadoe.org/user-files/9391da0f-5dd6-4e64-8075-9bab16f9cf44.pdf'}],
  },
];

window.EOC_CHAPTERS.genetics.push({
  id:'decisions',title:'Choose the Seed Evidence',standards:['SB2c'],
  question:'What evidence would justify using a DNA marker to choose drought-tolerant seeds?',
  opening:'A seed team is considering a genetic screening tool. Compare what a marker can tell the team with the evidence it needs before using the tool across its farms.',
  film:{visual:'pea',description:'A greenhouse introduces the crop trial. The model shows marker present and marker absent as two groups and holds drought survival as a separate observation to compare at the Hill and Valley sites.',
    text:'A DNA marker can help a grower identify plants that carry a particular stretch of DNA. It can help narrow the plants to test. But carrying the marker and surviving a drought are different observations. Compare marker groups grown under the same conditions. Then check what happened when the trial moved to another site.'},
  lab:{
    directions:'Read both simulated field trials. At each site, compare the same number of plants in each marker group under the same care during a dry period.',
    headers:['Trial condition','Marker present, survived out of 20','Marker absent, survived out of 20'],
    runs:[
      {id:'hill',label:'Open the first field trial',rows:[['Hill site',16,8]]},
      {id:'valley',label:'Open the second field trial',rows:[['Valley site',10,11]]},
    ],
  },
  checkpoint:{
    claim:{question:'Which recommendation is best supported by these trials?',options:[
      {label:'Use the marker by itself as a reliable way to choose plants for survival at every farm.',hint:'Compare which group did better at each site. The pattern is not the same.'},
      {label:'Use the marker to identify candidates and keep testing survival at multiple sites.'},
      {label:'Stop using the marker method because it cannot identify a DNA difference between the groups.',hint:'The method sorts plants by the marker. The question is whether that difference predicts survival reliably.'},
    ],answer:1},
    evidence:{question:'Which comparison supports that recommendation?',options:[
      {label:'The marker group and the group without the marker each started with 20 plants at both Hill and Valley.',hint:'That is part of the setup. Compare survival at both sites.'},
      {label:'At Hill, 16 of the 20 plants with the marker survived, leaving four marker plants that did not survive there.',hint:'One result may be promising. Include the comparison and the second site.'},
      {label:'With versus without the marker, 16 versus 8 survived at Hill and 10 versus 11 at Valley.'},
    ],answer:2},
  },
  transfer:{question:'A new marker predicts seedling survival in a greenhouse. What is the strongest next step before recommending it for farms?',options:[
    {label:'Test matched marker groups under relevant field conditions at several farms.'},
    {label:'Test only plants with the marker.',hint:'A comparison group helps you decide whether the marker is useful.'},
    {label:'Count how many seedlings carry the marker and stop there.',hint:'Marker presence and survival are different readings. Measure the outcome growers care about.'},
  ],answer:0,takeaway:'Use a genetic screening tool to identify candidates. Use matched field results across settings to judge whether it predicts the trait reliably.'},
  sources:[{title:'GaDOE Biology teacher notes, SB2c',url:'https://inspire.gadoe.org/user-files/9391da0f-5dd6-4e64-8075-9bab16f9cf44.pdf'}],
});

// Continue the inheritance case before moving down to molecular evidence.
const geneticsChapterOrder = ['meiosis','gene','decisions'];
window.EOC_CHAPTERS.genetics.sort((a,b) => geneticsChapterOrder.indexOf(a.id) - geneticsChapterOrder.indexOf(b.id));
