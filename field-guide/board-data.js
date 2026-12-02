(() => {
  const board = (title, steps, prompt, voice) => ({title,steps,prompt,voice});
  window.BiologyBoardData = {
    "cell-parts":board("Follow the cell’s jobs",[
      ["Read the instructions","The nucleus stores DNA. Ribosomes use the message to make a protein."],["Process and sort","The endoplasmic reticulum and Golgi help process and sort many proteins."],["Deliver and use","The location where a protein builds up helps identify the step that failed."]
    ],"If a protein builds up in one compartment, what movement should happen next?"),
    "molecules":board("Match a molecule’s structure to its job",[
      ["Lipids","Phospholipid heads face water and tails cluster away from it."],["Proteins","A folded shape can allow a protein to bind particular molecules."],["Other molecules","Sugars can supply energy or form structures. Nucleic acids store and convey information."]
    ],"Which feature of the molecule explains what it can do?"),
    "biotech-evidence":board("Decide what a genetic test can support",[
      ["Trace the sample","Check how it was obtained, labeled and compared."],["Interpret the match","A match can support an association between samples."],["Check the limit","Use other evidence to establish when, where or how a sample was left."]
    ],"Which part of the claim is supported by the test itself?"),
    "reproduction":board("Compare reproduction under the same conditions",[
      ["Count descendants","Rapid reproduction can increase numbers under stable conditions."],["Look for variation","Sexual reproduction can produce new combinations of alleles."],["Check the change","Compare each strategy under the same changed conditions before drawing a conclusion."]
    ],"What would you measure to compare the two strategies fairly?"),
    "population":board("Measure the factor and the response",[
      ["Name the proposed limit","Food, space, oxygen and other conditions can limit growth."],["Vary one factor","Use matched comparisons to see what changes when that factor varies."],["Track over time","Compare the factor and the population response over the same interval."]
    ],"Which data would support the claim that a resource is limiting growth?"),
    "tolerance":board("Separate survival from reproduction",[
      ["Find the condition","Locate the measured level on the tolerance model."],["Read survival","Check whether adults can survive at that level."],["Read replacement","Compare the range for reproduction. A population can shrink if adults survive but few offspring are added."]
    ],"If a population survives at the new level, what else would tell you whether it can grow?"),
    osmosis:board("Why a wet plant can lose water",[
      ["Compare the solutions","The surrounding solution is saltier than the fluid inside the plant cell."],
      ["Follow both paths","Water can cross both ways. In this comparison, more leaves the cell than enters it."],
      ["Connect to the blade","The inside loses water and pressure falls. The rigid cell wall keeps its outline while the contents may pull inward."]
    ],"If the blade loses support while the mud is wet, what would you predict about the cell’s water and pressure?",
    "The mud can be wet and the plant can still lose water. Look at the arrows. Water crosses the membrane in both directions, but more leaves the cell in this example. As the contents lose water, pressure falls. The rigid cell wall stays in place. What happens to the support that helps hold the blade up?"),
    balance:board("Moving both ways can still balance",[
      ["Cross left","Some water moves from right to left."],["Cross right","Some water also moves from left to right."],
      ["Compare rates","At equilibrium, equal amounts cross each way. Net movement is zero, even while individual molecules keep moving."]
    ],"If four molecules cross each way in the same interval, what is the net movement?",
    "At equilibrium, water molecules can still cross the membrane. Compare the two directions. If the same amount crosses each way, the movements balance and net movement is zero."),
    mass:board("Connect the mass reading to water movement",[
      ["Match the sample","Use the before and after readings for the same piece. Check its treatment label."],
      ["Find the sign","Subtract before from after. A negative change means the tissue became lighter."],
      ["Name the inference","A decrease supports net water loss in this model. The balance measures tissue mass, so the cell mechanism is an explanation of that pattern."]
    ],"Which before-and-after reading supports net water loss? How can you tell?",
    "Match the sample before you subtract. Use the same piece at the start and finish. If the final mass is lower, the mass change is negative. That supports water loss under the model conditions."),
    design:board("Change one thing at a time",[
      ["Change salt","Vary salt concentration and include a zero percent fresh-water reference."],
      ["Match conditions","Keep soak time, tissue, temperature and solution volume comparable. Use repeated pieces in each group."],
      ["Compare changes","Measure each piece before and after. If salt and time both changed, revise the setup before interpreting the results."]
    ],"If salt concentration and soak time changed together, what should you hold steady in your next trial?",
    "Look across the cups. The factor this experiment changes is salt concentration. Keep the time and tissue comparable. If one cup also soaks longer, either salt or time could affect the result. Revise the setup and check again."),
    duration:board("A control and a supported preset are different",[
      ["Same time","Equal soak times control time across groups."],["Check the preset","The available simulation gives readings for thirty virtual minutes."],
      ["Rerun within the model","Set the same supported duration for each cup. Use the actual readings after the new trial."]
    ],"Would equal soak times of twenty minutes make an unfair comparison, or leave you without readings from this preset?",
    "Equal times control time, even when you choose an unsupported setting. This model gives readings at thirty virtual minutes. Use the supported duration for each cup before looking at outcomes."),
    cite:board("Build a claim, evidence and reasoning link",[
      ["Claim","State what happened under the conditions of the test."],["Evidence","Name the recorded readings and select a source line that explains the mechanism."],
      ["Reasoning","Tell how the mechanism in the passage could produce your measured pattern. Use your own words."]
    ],"What does the source line explain that the measurements alone cannot show?",
    "Check the job of each piece. Your data show the pattern. The source sentence helps explain how the pattern could happen. Your reasoning is the part where you connect the two."),
    pea:board("Trace a green seed back to both parents",[
      ["Start with the offspring","A green seed has two lowercase y alleles in this model."],
      ["Trace one allele at a time","The green tester can pass only lowercase y. The offspring gets its other allele from the mystery parent."],
      ["Use both clues","The mystery parent contributed a lowercase y and looked yellow. A small all-yellow tray by itself can still happen by chance."]
    ],"If the tester supplies one allele, where would the second allele in a green seed have to come from?",
    "Start at the green seed. It needs two lowercase y alleles, one from each parent. The green tester can pass only lowercase y. Trace the other copy to the mystery parent, then use the clue that it looked yellow."),
    "pea-pattern":board("A probability leaves room for variation",[
      ["Read the cross","A heterozygous yellow parent crossed with a green tester can pass either of its two alleles."],
      ["Read each tray","Count green seeds and divide by the total. Keep the same tester and conditions when comparing trays."],
      ["Compare repeats","Small trays can produce different counts even when each seed has the same predicted chance."]
    ],"If two matched trays show different green counts, what tells you whether they can still fit the same cross?"),
    classification:board("Compare the same inherited feature",[
      ["Match the view","Use the same magnification and inspect the same section of each wing."],
      ["Use the inherited trait","Compare wing scales and other structures. A shared activity such as visiting flowers is a different kind of observation."],
      ["Follow the branches","On a branching tree, compare where lineages meet. Close placement on the page is different from sharing a recent branch point."]
    ],"What can the shared structure tell you that shared behavior alone cannot?",
    "Match the magnification and the part of the wing first. Compare the inherited structures, then follow the branches backward to where the lineages meet."),
    ecology:board("Connect the redfish clue to what you measured",[
      ["Notice the field clue","Fewer tailing redfish were observed on the return visit. Sightings can vary for several reasons."],
      ["Use the controlled comparison","Compare oxygen readings from the matched tanks at the same time point. Check which treatment changed."],
      ["Explain a possible mechanism","Decomposers can use oxygen as they break down material. The tank pattern supports a possible explanation under the simulation conditions."]
    ],"Which observation raised the question, and which measurement actually tests the explanation?",
    "The redfish sightings give us a question. Compare dissolved oxygen in the two tank conditions to test one explanation. Decomposers use oxygen as they break material down. What does the tank show, and what would you still need to measure in the creek?"),
    evolution:board("Follow survival into the next generation",[
      ["Compare starting groups","Look at the starting distributions before comparing survivors."],
      ["Ask who survived and reproduced","Different environments can favor different inherited traits. Chance can also change small samples."],
      ["Count the young","Use offspring data to tell whether the inherited trait became more common across generations."]
    ],"Which result would show a population changed after offspring were counted, instead of only showing who survived?",
    "Compare where both groups started. Then ask who survived and who had offspring. To explain a change in a population over generations, look for an inherited trait and check the next generation."),
    "cells/light":board("Read carbon dioxide as a net change",[
      ["Compare like chambers","Use the same time interval and compare starting and ending carbon dioxide."],["In light","Photosynthesis can remove carbon dioxide faster than respiration adds it."],["In darkness","Photosynthesis stops without light while respiration continues."]
    ],"Does a falling carbon dioxide reading tell you that respiration stopped?"),
    "cells/bubble":board("Use the foam as indirect evidence",[
      ["Compare conditions","Check which enzyme treatment varied and which timing and measurements stayed the same."],["Read repeats","Compare foam at the same time in both runs."],["Explain the limit","Foam is an indirect sign of oxygen released as catalase breaks down peroxide. It does not count enzyme molecules."]
    ],"Which comparison tells you more about catalase activity than a single foam reading?"),
    "cells/division":board("Follow the products of cell division",[
      ["Start with one cell","Track how the DNA is copied and organized before division."],["Mitosis","Separate copied chromosomes into two cells with comparable genetic information."],["Meiosis","Two divisions can make cells with half the chromosome number and different combinations."]
    ],"Which evidence would tell you whether the process could produce gametes?"),
    "genetics/meiosis":board("Follow one allele from each parent",[
      ["Separate the pair","Alleles separate during gamete formation."],["Combine at fertilization","An offspring gets a copy from each parent."],["Read possible outcomes","A Punnett square predicts possible genotypes and probabilities for individual offspring."]
    ],"What would have to come from each parent for an offspring to inherit two recessive copies?"),
    "genetics/gene":board("Trace DNA to a visible trait",[
      ["DNA to RNA","Transcription uses DNA information to make RNA."],["RNA to protein","A change in codons can change an amino acid. Some codon changes preserve the amino acid."],["Protein to pigment","The activity of a protein can affect how much pigment the flower makes."]
    ],"Trace the step between a sequence change and the trait you can see."),
    "genetics/decisions":board("Read the survival comparison carefully",[
      ["Compare groups","Use the same starting totals and check the conditions in each trial."],["Match evidence to a claim","A survival difference can support an association under those conditions."],["Choose a next test","Vary one condition and repeat before claiming that the marker itself caused the difference."]
    ],"Which comparison could separate the marker’s association from other effects?"),
    "classification/wingprint":board("Match magnification before comparing wings",[
      ["Align the scans","Inspect the same wing region at the same magnification."],["Compare structures","Use scales or another inherited feature you can actually see in the records."],["Test a placement","Look for the specimen that shares the relevant trait and the branch point that supports the claim."]
    ],"What evidence would you need to place two flower visitors on nearby branches?"),
    "classification/microscope":board("Use a combination of cell structures",[
      ["Check for a nucleus","A nucleus distinguishes the eukaryotic examples in this comparison."],["Check for ribosomes","Cells use ribosomes to make proteins. A virus lacks its own ribosomes."],["Check what the entity can do","Use its structures and dependence on a host together when classifying an unfamiliar sample."]
    ],"How could you distinguish a bacterium from a virus when both lack a nucleus?"),
    "ecology/runoff":board("Connect a garden plan to measurable runoff",[
      ["Match the conditions","Compare garden or tank setups under the same starting conditions."],["Use two readings","Compare runoff nitrate and dissolved oxygen in the records."],["Weigh the tradeoff","Check whether the plan meets the oxygen goal while retaining the needed garden area."]
    ],"Which results matter if the goal includes both water quality and keeping usable garden area?"),
    "ecology/food-web":board("Trace a change through the food web",[
      ["Find the direct link","Trace the feeding relation that connects the two organisms."],["Look for an indirect link","A change in one population can affect competitors and food sources through another organism."],["Check your evidence","Compare matched tanks and use readings that test the proposed direction of change."]
    ],"Which organism would you check first to explain the next indirect change?"),
    "evolution/chance":board("Tell selection apart from chance",[
      ["Match the start","Compare similar starting populations."],["Look for a repeated relationship","Selection can produce a pattern between inherited traits and survival or reproduction under a condition."],["Allow for chance","Random events can shift a small population. Compare replicated conditions and how the shift arose."]
    ],"What evidence would convince you the shift was related to a trait instead of a random loss?"),
    "evolution/fossils":board("Compare independent evidence of ancestry",[
      ["Compare the fossils","Look for a shared structural pattern in context."],["Compare sequence evidence","Use aligned features from living groups to support or adjust the proposed relationship."],["Use both together","Agreements across different evidence lines strengthen a claim about common ancestry."]
    ],"What could a fossil show, and what could an independent sequence comparison add?"),
    "evolution/speciation":board("Separate geographic and reproductive isolation",[
      ["Separate populations","A physical barrier can limit contact and gene flow."],["Bring opportunity back","Observe what happens when organisms can encounter each other again."],["Use breeding evidence","Evidence about successful reproduction matters more than distance alone when testing reproductive isolation."]
    ],"What would you observe to tell whether contact alone restored gene flow?"),
    "evolution/resistance":board("Trace resistance across generations",[
      ["Find variation at the start","Some individuals may already have an inherited tolerance."],["Apply the condition","Tolerant individuals can be more likely to survive and reproduce under that treatment."],["Count the descendants","Over generations an inherited trait can become more common in the population."]
    ],"What would the first and later counts show if an inherited trait became more common?")
  };
})();
