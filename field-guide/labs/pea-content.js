export const sourcePassage = {
  id: 'pea-field-notebook',
  version: 1,
  title: 'Reading a test cross',
  sentences: [
    'In this model, yellow pea seed color shows when a seed has at least one uppercase Y allele.',
    'A green seed has two lowercase y alleles.',
    'Each offspring receives one allele from each parent.',
    'A green tester can pass only a lowercase y allele. If the offspring is green, the other parent must also have passed a lowercase y.',
    'A predicted ratio describes a chance for each offspring. A small set of seeds may not match that ratio exactly.',
  ],
  feedback: [
    'This explains why the mystery seed looked yellow. It does not show what that plant passed to a green offspring.',
    'This gives the green offspring’s genotype. Find the source that traces those two alleles back to the parents.',
    'This explains how any offspring gets two alleles. Find the sentence that applies this idea to a green tester.',
    'This traces the recessive alleles to both parents. Link it to the green count in your tray.',
    'This explains why trays can vary. It does not trace the green offspring’s alleles to its parents.',
  ],
};

export const legacyQuestions = {
  A: [
    {skill:'alleles', prompt:'For a Yy × Yy cross, what fraction of possible offspring genotypes are green?', options:['0 of 4','1 of 4','2 of 4'], key:1, why:'Only yy shows green, and one of the four equally likely combinations is yy.'},
    {skill:'tester', prompt:'A new yellow line could be YY or Yy. Which partner best distinguishes those possibilities?', options:['A YY tester','Another yellow plant with an unknown genotype','A green yy tester'], key:2, why:'A yy tester always passes y, so a green offspring reveals y from the yellow parent.'},
    {skill:'pattern', prompt:'Two Yy × yy trays yield 6 and 10 green seeds out of 16 each. Which interpretation fits?', options:['Both trays can fit a 50% probability','The trays must both contain exactly 8 green seeds','The probability changes each time a seed is counted'], key:0, why:'Each offspring has its own chance. Small samples can fall above or below the expectation.'},
    {skill:'tester', prompt:'A yellow plant crossed with yy produced five green seeds. Which conclusion is supported?', options:['The yellow parent is YY','The yellow parent is yy','The yellow parent is Yy'], key:2, why:'The yellow parent carries Y to show yellow and must have passed y to a green offspring.'},
  ],
  B: [
    {skill:'alleles', prompt:'What fraction of offspring from YY × yy are predicted to be yellow?', options:['All','Half','One quarter'], key:0, why:'Every offspring inherits Y from one parent and y from the other.'},
    {skill:'tester', prompt:'Why will a confirmed YY tester hide the difference between YY and Yy mystery parents?', options:['It gives every offspring a Y','It gives every offspring a y','It gives offspring both of its alleles'], key:0, why:'A Y from the tester makes the offspring yellow either way.'},
    {skill:'pattern', prompt:'One tray has 3 green out of 8, another has 12 out of 32. Which comparison is fair?', options:['Compare the green counts alone','Compare the green proportions','Ignore the tray with fewer seeds'], key:1, why:'Both are 37.5% green. Proportions account for unequal sample sizes.'},
    {skill:'tester', prompt:'A yellow × yy cross produced four yellow seeds and zero green. Can you conclude the yellow parent is YY?', options:['Yes, because four seeds settle the question','No, because four yellow seeds can also occur by chance from Yy','Yes, because recessive alleles disappear'], key:1, why:'You could draw four yellow outcomes from a Yy cross. More offspring would strengthen the evidence.'},
  ],
};

export const questions = {
  A: [
    {skill:'alleles', prompt:'A green yy line is crossed with a second green yy line. What proportion of their offspring is predicted to have green seeds?', options:['None','All','Half'], key:1, why:'Both parents can pass only y, so all four Punnett-square combinations are yy.'},
    legacyQuestions.A[1],
    {skill:'pattern', prompt:'In a separate grower’s test, a Yy × yy cross produces 5 green seeds in one tray and 11 in another. Both trays contain 16 seeds. What do the results tell you?', options:legacyQuestions.A[2].options, key:0, why:legacyQuestions.A[2].why},
    {skill:'citation', passage:[
      'The greenhouse team labeled the unknown yellow line P3.',
      'A green offspring gets a lowercase y allele from each parent.',
      'The team grew all the seedlings under the same lights.',
    ], prompt:'Line P3 produced green offspring when crossed with a green yy tester. Which notebook sentence supports the claim that P3 supplied a y allele?', options:['Sentence 1','Sentence 2','Sentence 3'], key:1, why:'Sentence 2 links the green offspring’s alleles to both parents. The labels and lighting do not explain inheritance.'},
  ],
  B: [
    ...legacyQuestions.B.slice(0, 3),
    {skill:'citation', passage:[
      'The yellow parent was crossed with a confirmed yy tester.',
      'Four offspring were counted, and all four were yellow.',
      'A Yy parent passes Y or y by chance, so a small sample can contain only yellow offspring.',
    ], prompt:'Which notebook sentence best supports gathering more evidence before ruling out a Yy parent?', options:['Sentence 1','Sentence 2','Sentence 3'], key:2, why:'Sentence 3 explains why four yellow offspring are possible even if the parent carries y.'},
  ],
};

export const drills = {
  citation: [
    {prompt:'A green offspring appears after a test cross. Which field note supports the claim that the yellow parent contributed y?', options:['The yellow plant had five pods.','Each parent contributed one allele, and the green tester supplied only y.','The plants were watered on Tuesday.'], key:1, hint:'Choose the note that links the offspring’s alleles to its parents.', why:'The tester supplies one y. A green offspring needs a second y, which came from the yellow parent.'},
    {prompt:'A second test produces 9 green seeds out of 16. Which note explains why this can fit a prediction of 50% green?', options:['Sixteen seeds were counted.','The tester had green seeds.','The prediction is a probability for each seed, and small samples can vary.'], key:2, hint:'Look for evidence about what a probability predicts in a small sample.', why:'A count from one small tray can differ from the expected proportion.'},
  ],
  alleles: [
    {prompt:'One parent is yy, the other is Yy. Which pair will appear green?', options:['YY','Yy','yy'], key:2, hint:'Look for a pair without an uppercase Y.', why:'Only the pair yy lacks a dominant Y.'},
    {prompt:'Which allele can a YY parent pass on for this gene?', options:['Y only','y only','Y or y'], key:0, hint:'Read the two copies in the parent, then choose what one copy could be.', why:'Both of its copies are Y.'},
  ],
  tester: [
    {prompt:'A yellow pea line makes a green offspring with a yy tester. What must the yellow parent have passed?', options:['Y','y','Both copies'], key:1, hint:'The offspring has two lowercase copies. The tester supplied one copy.', why:'One y came from the tester. The other had to come from the yellow parent.'},
    {prompt:'Which tester could still reveal a hidden y in a second mystery line?', options:['A known YY plant','A known yy plant','Whichever plant is taller'], key:1, hint:'A tester that always gives uppercase Y makes every offspring yellow.', why:'Using a tester that always passes y makes a green outcome informative.'},
  ],
  pattern: [
    {prompt:'Your Yy × yy model predicts 50% green. A tray of 10 has 4 green. Is this possible?', options:['Yes, chance can make a small tray differ','No, it must contain five','No, every seed must be green'], key:0, hint:'Think about whether a probability controls what happens in one small tray.', why:'50% is a probability, and ten outcomes do not have to split exactly in half.'},
    {prompt:'Which gives stronger evidence about the typical split in this model?', options:['One tray of four','Several independent trays of 24','The color of the parent’s pod'], key:1, hint:'Look for the option that lets you compare more offspring.', why:'Larger repeated samples reduce the influence of chance on the observed proportion.'},
  ],
};
