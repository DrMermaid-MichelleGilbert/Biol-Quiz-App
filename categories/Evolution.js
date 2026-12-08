const evolutionQuestions = [
{
    question: "Which of the following is a characteristic of all living organisms?",
    category: "Evolution",
    exam: "Exam 1", difficulty:  "Easy",
    options: ["Photosynthesis", "Cellular organization", "Movement", "Multicellularity"],
    correct: 1,
    explanations: [
      "Not all organisms perform photosynthesis.",
      "All living things are made of one or more cells.",
      "Not all organisms move (e.g., plants).",
      "Some organisms are unicellular."
    ]
  },
{
  question: "What is the primary mechanism that drives evolution by natural selection?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "Organisms change because they need to survive",
    "Individuals evolve during their lifetime",
    "Differential survival and reproduction of individuals",
    "All traits are equally likely to be passed on"
  ],
  correct: 2,
  explanations: [
    "This reflects a common misconception—organisms do not change because they 'need' to.",
    "Evolution occurs at the population level, not within individuals.",
    "Traits that improve survival/reproduction become more common.",
    "Some traits are favored due to environmental pressures."
  ]
},
{
  question: "Which statement best describes evolution?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "Change in individuals over time",
    "Change in allele frequencies in a population",
    "Growth of organisms during development",
    "Adaptation within a single organism"
  ],
  correct: 1,
  explanations: [
    "Individuals do not evolve—populations do.",
    "Evolution is defined as a change in allele frequencies.",
    "Growth is development, not evolution.",
    "Adaptation occurs across generations, not within one organism."
  ]
},
{
  question: "Which of the following provides the raw material for evolution?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Natural selection",
    "Genetic variation",
    "Migration",
    "Reproduction"
  ],
  correct: 1,
  explanations: [
    "Natural selection acts on variation but does not create it.",
    "Variation is necessary for selection to occur.",
    "Migration can introduce variation but does not generate it initially.",
    "Reproduction passes traits but doesn't necessarily create new ones."
  ]
},
{
  question: "In a phylogenetic tree, what does a branch point (node) represent?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "An individual organism",
    "A point where one species becomes extinct",
    "A common ancestor shared by lineages",
    "The most advanced species"
  ],
  correct: 2,
  explanations: [
    "Phylogenies represent populations, not individuals.",
    "Nodes are not extinction events.",
    "A node represents a common ancestor.",
    "There is no concept of 'most advanced' in evolution."
  ]
},
{
  question: "Which of the following best describes a phylogenetic tree?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "A diagram showing which organisms are most complex",
    "A chart ranking organisms from primitive to advanced",
    "A hypothesis about evolutionary relationships",
    "A timeline of individual organism lifespans"
  ],
  correct: 2,
  explanations: [
    "Phylogenies are not based on complexity.",
    "Evolution does not have rankings.",
    "Phylogenetic trees are scientific hypotheses.",
    "They do not track individual lifespans."
  ]
},
{
  question: "Which mechanism of evolution involves random changes in allele frequencies?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Natural selection",
    "Genetic drift",
    "Gene flow",
    "Mutation"
  ],
  correct: 1,
  explanations: [
    "Natural selection is non-random.",
    "Genetic drift is random change.",
    "Gene flow involves movement between populations.",
    "Mutation introduces new alleles, not frequency changes alone."
  ]
},
{
  question: "Which mechanism of evolution results from individuals moving between populations?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "Mutation",
    "Natural selection",
    "Gene flow",
    "Genetic drift"
  ],
  correct: 2,
  explanations: [
    "Mutation creates variation.",
    "Natural selection depends on differential survival.",
    "Gene flow occurs when individuals move between populations.",
    "Drift is random change."
  ]
},
{
  question: "Approximately how old is life on Earth?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "About 4.5 million years",
    "About 500 million years",
    "About 3.5 to 4 billion years",
    "About 10,000 years"
  ],
  correct: 2,
  explanations: [
    "This is far too recent.",
    "This underestimates the age of life.",
    "Life is approximately 3.5 to 4 billion years old.",
    "This reflects a non-scientific estimate."
  ]
},
{
  question: "A population of bacteria becomes resistant to an antibiotic over several generations. Which mechanism best explains this change?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Bacteria developed resistance because they needed it",
    "Resistant bacteria survived and reproduced more successfully",
    "All bacteria became resistant at the same time",
    "The antibiotic caused all bacteria to mutate"
  ],
  correct: 1,
  explanations: [
    "Organisms do not evolve because they need to.",
    "Natural selection favors resistant individuals.",
    "Resistance is not uniform across all individuals.",
    "Mutations occur randomly, not directed by antibiotics."
  ]
},
{
  question: "A population of beetles includes both green and brown individuals. Birds eat more green beetles. What will likely happen over time?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Green beetles will become more common",
    "Brown beetles will become more common",
    "Both colors will remain equally common",
    "Beetles will change color during their lifetime"
  ],
  correct: 1,
  explanations: [
    "Green beetles are selected against.",
    "Brown beetles survive at higher rates.",
    "Selection changes frequencies.",
    "Individuals do not change traits like this."
  ]
},
{
  question: "A hurricane randomly kills many individuals in a population. The surviving population has different allele frequencies. What mechanism occurred?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Natural selection",
    "Genetic drift",
    "Gene flow",
    "Mutation"
  ],
  correct: 1,
  explanations: [
    "No selection based on fitness occurred.",
    "Random events can alter allele frequencies.",
    "No migration occurred.",
    "Mutation was not the main factor."
  ]
},
{
  question: "A group of individuals migrates into a population and introduces new alleles. What is this an example of?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Mutation",
    "Genetic drift",
    "Gene flow",
    "Natural selection"
  ],
  correct: 2,
  explanations: [
    "Mutation creates new variation internally.",
    "Drift is random change.",
    "Gene flow involves movement between populations.",
    "Selection depends on fitness differences."
  ]
},
{
  question: "In a phylogenetic tree, two species share a more recent common ancestor than either does with a third species. What does this indicate?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "They evolved earlier",
    "They are more closely related",
    "They are more complex",
    "They share identical DNA"
  ],
  correct: 1,
  explanations: [
    "Timing is not the key idea.",
    "Recent ancestry indicates closer relationship.",
    "Complexity is not represented.",
    "They are not genetically identical."
  ]
},
{
  question: "Which of the following best describes natural selection?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "Individuals change traits during their lifetime",
    "Traits that increase reproductive success become more common in a population",
    "All individuals contribute equally to the next generation",
    "Organisms evolve because they need to survive"
  ],
  correct: 1,
  explanations: [
    "Individuals do not evolve—populations do.",
    "Traits that improve reproductive success become more common over generations.",
    "Reproduction is not equal among individuals.",
    "Evolution is not driven by need."
  ]
},
{
  question: "What is meant by 'fitness' in evolutionary biology?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "Strength and physical ability",
    "Ability to survive and reproduce",
    "Speed of movement",
    "Size of the organism"
  ],
  correct: 1,
  explanations: [
    "Biological fitness is not defined by physical strength.",
    "Biological fitness is measured by reproductive success.",
    "Speed may help survival, but is not the definition.",
    "Size alone does not determine fitness."
  ]
},
{
  question: "Which of the following is an example of adaptation?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "A bird learning to sing a new song",
    "A population of insects developing resistance to pesticides",
    "A person growing taller",
    "An organism changing behavior during life"
  ],
  correct: 1,
  explanations: [
    "Learning is not evolution, but is associated with animal behavior and cognition.",
    "Genetic traits change across generations in populations.",
    "Growth is development, not evolution.",
    "Behavioral changes within a lifetime are not adaptations."
  ]
},
{
  question: "Which of the following best describes a population?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "A group of individuals of different species in one area",
    "All organisms on Earth",
    "A group of individuals of the same species in one area",
    "A single organism"
  ],
  correct: 2,
  explanations: [
    "That describes a community.",
    "This is much too broad.",
    "Evolution occurs within populations.",
    "A population requires multiple individuals."
  ]
},
{
  question: "A population of bacteria initially contains a few antibiotic-resistant individuals. After antibiotic exposure, nearly all surviving bacteria are resistant. What explains this?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Antibiotics caused bacteria to develop resistance",
    "Resistant individuals already existed and were selected for",
    "All bacteria became resistant through mutation simultaneously",
    "Resistance developed because bacteria needed it to survive"
  ],
  correct: 1,
  explanations: [
    "Antibiotics do not induce directed change.",
    "Pre-existing variation is selected.",
    "Mutations do not happen simultaneously like this.",
    "Need does not drive evolution."
  ]
},
{
  question: "A small population colonizes a new island. The allele frequencies differ from the original population purely by chance. Which process is this?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Natural selection",
    "Founder effect (genetic drift)",
    "Gene flow",
    "Mutation"
  ],
  correct: 1,
  explanations: [
    "Selection involves fitness differences.",
    "A small founding group leads to drift.",
    "Gene flow would require movement between populations.",
    "Mutation is not the primary cause here."
  ]
},
{
  question: "In a changing environment, a trait that was once beneficial becomes disadvantageous. What does this demonstrate about evolution?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Evolution always produces perfect traits",
    "Fitness is dependent on environment",
    "Traits do not change once established",
    "All traits are equally beneficial"
  ],
  correct: 1,
  explanations: [
    "Evolution does not produce perfection.",
    "Fitness depends on environmental context.",
    "Traits can change in frequency.",
    "Traits differ in their advantages."
  ]
},
{
  question: "Two populations of the same species become geographically separated. Over time, they accumulate genetic differences. Which processes could contribute to this divergence?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Only mutation",
    "Mutation, natural selection, and genetic drift",
    "Only gene flow",
    "Only reproduction"
  ],
  correct: 1,
  explanations: [
    "Mutation alone is not sufficient.",
    "Multiple mechanisms drive divergence.",
    "Gene flow would reduce differences.",
    "Reproduction alone does not explain divergence."
  ]
},
{
  question: "A trait increases in frequency in a population even though it does not improve survival or reproduction. Which mechanism is most likely responsible?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Natural selection",
    "Genetic drift",
    "Adaptation",
    "Mutation directed by need"
  ],
  correct: 1,
  explanations: [
    "Selection requires fitness advantage.",
    "Drift can change frequencies randomly.",
    "Adaptation implies benefit.",
    "Mutations are not directed by need."
  ]
},
{
  question: "Mutation is important in evolution because it:",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Always improves fitness",
    "Introduces new genetic variation",
    "Occurs only when needed",
    "Eliminates harmful traits"
  ],
  correct: 1,
  explanations: [
    "Mutations can be beneficial, neutral, or harmful.",
    "Mutations create new variation.",
    "Mutations are random, not purposeful.",
    "Selection, not mutation alone, affects trait frequency."
  ]
},
{
  question: "Which situation is an example of genetic drift?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "A drought favors taller plants",
    "A random event kills part of a population",
    "Birds choose the most colorful mates",
    "Migration increases genetic diversity"
  ],
  correct: 1,
  explanations: [
    "That describes natural selection.",
    "Random events can change allele frequencies.",
    "This describes sexual selection.",
    "That describes gene flow."
  ]
},
{
  question: "Gene flow has what effect on populations?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Eliminates genetic variation",
    "Introduces new alleles into a population",
    "Prevents reproduction",
    "Only occurs through mutation"
  ],
  correct: 1,
  explanations: [
    "Gene flow can increase variation.",
    "Movement of individuals introduces new alleles.",
    "It does not prevent reproduction.",
    "Gene flow is different from mutation."
  ]
},
{
  question: "Why does natural selection not lead to perfect organisms?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Evolution has a goal of imperfection",
    "Selection works only on existing variation and is influenced by changing environments",
    "All traits are equally selected",
    "Mutations are always harmful"
  ],
  correct: 1,
  explanations: [
    "Evolution has no goal.",
    "Selection works with what exists and environments change.",
    "Traits are not equally favored.",
    "Mutations are not always harmful."
  ]
},
{
  question: "Which of the following best describes a phylogenetic tree?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "A diagram showing the size of organisms",
    "A depiction of evolutionary relationships among species",
    "A ranking of organisms from primitive to advanced",
    "A chart of population sizes"
  ],
  correct: 1,
  explanations: [
    "Size is not represented in phylogenies.",
    "Phylogenies represent evolutionary relationships.",
    "Evolution does not have rankings.",
    "Population size is not what phylogenies show."
  ]
},
{
  question: "If two species share a recent common ancestor, they are:",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "More complex than others",
    "More closely related to each other",
    "The same species",
    "Genetically identical"
  ],
  correct: 1,
  explanations: [
    "Complexity is not relevant.",
    "Recent common ancestry means closer evolutionary relationship.",
    "They remain distinct species.",
    "They are not genetically identical."
  ]
},
{
  question: "A population of insects contains variation in coloration. After a volcanic eruption darkens the environment, darker individuals become more common. What explains this change?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Dark insects changed color to survive",
    "Darker individuals had higher survival and reproduction",
    "The environment directly caused all insects to darken",
    "All insects developed the same mutation"
  ],
  correct: 1,
  explanations: [
    "Individuals do not change traits in response to need.",
    "Natural selection favored darker individuals with higher fitness.",
    "The environment selects but does not directly change traits.",
    "Mutations are random and not uniform across individuals."
  ]
},
{
  question: "A small isolated population shows rapid changes in allele frequency across generations. Which factor most strongly contributes?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Large population size",
    "Genetic drift",
    "Uniform selection pressures",
    "Lack of mutation"
  ],
  correct: 1,
  explanations: [
    "Large populations reduce random effects.",
    "Small populations experience strong genetic drift.",
    "Selection alone does not explain rapid random shifts.",
    "Mutation still occurs and is not absent."
  ]
},
{
  question: "Two populations experience identical environments but evolve different traits. What best explains this?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Natural selection always produces identical results",
    "Differences in starting genetic variation",
    "No evolutionary process occurred",
    "Traits are predetermined"
  ],
  correct: 1,
  explanations: [
    "Selection outcomes depend on variation present.",
    "Different starting variation leads to different evolutionary outcomes.",
    "Evolution would still occur under these conditions.",
    "Traits are influenced by variation and environment, not predetermined."
  ]
},
{
  question: "A beneficial mutation spreads slowly in a population instead of rapidly. Why might this occur?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "All mutations spread at the same rate",
    "Population size and random drift influence spread",
    "Beneficial mutations are always eliminated",
    "Selection cannot act on mutations"
  ],
  correct: 1,
  explanations: [
    "Spread depends on ecological and population context.",
    "Drift, population size, and reproduction affect spread rate.",
    "Beneficial mutations are typically favored, not eliminated.",
    "Selection acts directly on variation including mutations."
  ]
},
{
  question: "A trait remains common even though it slightly reduces survival. What could explain this?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "It increases reproductive success",
    "It is not inherited",
    "Natural selection is not acting",
    "The trait is random each generation"
  ],
  correct: 0,
  explanations: [
    "Traits can persist if they improve reproduction despite survival costs.",
    "Heritability is required for persistence.",
    "Selection is always acting in populations.",
    "Traits are inherited, not randomly recreated."
  ]
},
{
  question: "Which scenario best demonstrates gene flow preventing divergence?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Populations remain isolated over time",
    "Individuals frequently migrate between populations",
    "Mutations occur independently",
    "Genetic drift increases differences"
  ],
  correct: 1,
  explanations: [
    "Isolation increases divergence.",
    "Gene flow mixes alleles and reduces differences.",
    "Mutation alone does not homogenize populations.",
    "Drift typically increases differences."
  ]
},
{
  question: "A trait has no effect on fitness but increases in frequency. What explains this?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Natural selection",
    "Genetic drift",
    "Environmental adaptation",
    "Directed mutation"
  ],
  correct: 1,
  explanations: [
    "Selection requires fitness differences.",
    "Drift can change allele frequencies randomly.",
    "Adaptation requires fitness benefit.",
    "Mutations are not directed by need."
  ]
},
{
  question: "Why might two closely related species have very different traits?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "They share no common ancestor",
    "They experienced different selection pressures",
    "Traits are random in evolution",
    "Evolution is not predictable"
  ],
  correct: 1,
  explanations: [
    "They share a common ancestor despite differences.",
    "Different environments lead to different adaptations.",
    "Traits are influenced by selection and variation.",
    "Evolution has patterns based on mechanisms."
  ]
},
{
  question: "What limits the speed of natural selection?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Lack of mutation and variation",
    "Too much variation",
    "Independent assortment",
    "Uniform environments"
  ],
  correct: 0,
  explanations: [
    "Selection can only act on existing variation.",
    "Variation generally supports selection.",
    "This does not directly limit selection speed.",
    "Environment alone does not limit selection without variation."
  ]
},
{
  question: "Why does environmental change not always lead to adaptation?",
  category: "Evolution",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Organisms always adapt successfully",
    "Populations may lack suitable variation",
    "Selection stops during change",
    "Mutations increase immediately"
  ],
  correct: 1,
  explanations: [
    "Adaptation is not guaranteed.",
    "Without variation, selection cannot produce adaptation.",
    "Selection continues in changing environments.",
    "Mutations remain random and gradual."
  ]
},
{
  question: "A radioactive isotope has a half-life of 10 years. If a sample begins with 100 grams, how much remains after 20 years?",
  category: "Evolution",
  exam: "Exam 1",
  difficulty: "Medium",
  options: [
    "50 grams",
    "25 grams",
    "12.5 grams",
    "75 grams"
  ],
  correct: 1,
  explanations: [
    "Only one half-life has passed after 10 years.",
    "Two half-lives reduce 100 → 50 → 25 grams.",
    "Three half-lives would produce 12.5 grams.",
    "Radioactive decay is not linear."
  ]
},
{
  question: "A fossil contains 25% of its original radioactive carbon. Approximately how many half-lives have passed?",
  category: "Evolution",
  exam: "Exam 1",
  difficulty: "Medium",
  options: [
    "1",
    "2",
    "3",
    "4"
  ],
  correct: 1,
  explanations: [
    "One half-life leaves 50%.",
    "Two half-lives leave 25%.",
    "Three half-lives leave 12.5%.",
    "Four half-lives leave 6.25%."
  ]
},
{
  question: "A medication has a half-life of 8 hours. A patient takes 80 mg. How much remains after 16 hours?",
  category: "Evolution",
  exam: "Exam 1",
  difficulty: "Medium",
  options: [
    "40 mg",
    "20 mg",
    "10 mg",
    "60 mg"
  ],
  correct: 1,
  explanations: [
    "One half-life leaves 40 mg.",
    "Two half-lives leave 20 mg.",
    "Three half-lives leave 10 mg.",
    "Drug elimination follows repeated halving."
  ]
},
{
  question: "Which sample is oldest if all samples originally contained the same amount of a radioactive isotope?",
  category: "Evolution",
  exam: "Exam 1",
  difficulty: "Hard",
  options: [
    "50% remaining",
    "25% remaining",
    "12.5% remaining",
    "75% remaining"
  ],
  correct: 2,
  explanations: [
    "More isotope remains than in 12.5%.",
    "More isotope remains than in 12.5%.",
    "The least remaining isotope indicates the greatest age.",
    "This sample has undergone less decay."
  ]
},
{
  question: "A scientist finds that a rock contains one-eighth of its original radioactive isotope. How many half-lives have elapsed?",
  category: "Evolution",
  exam: "Exam 1",
  difficulty: "Hard",
  options: [
    "2",
    "3",
    "4",
    "8"
  ],
  correct: 1,
  explanations: [
    "Two half-lives leave one-quarter.",
    "Three half-lives leave one-eighth.",
    "Four half-lives leave one-sixteenth.",
    "Half-lives are not counted this way."
  ]
},
{
  question: "A medication has a half-life of 6 hours. Which statement is correct?",
  category: "Evolution",
  exam: "Exam 1",
  difficulty: "Medium",
  options: [
    "The medication disappears completely after 6 hours",
    "Half of the medication remains after 6 hours",
    "6 mg are lost every hour",
    "The medication doubles every 6 hours"
  ],
  correct: 1,
  explanations: [
    "Half-life means half remains, not complete disappearance.",
    "This is the definition of a half-life.",
    "Decay is exponential rather than linear.",
    "The amount decreases rather than increases."
  ]
},
{
  question: "A radioactive isotope has a half-life of 100 years. A sample contains 12.5% of its original amount. Approximately how old is the sample?",
  category: "Evolution",
  exam: "Exam 1",
  difficulty: "Hard",
  options: [
    "100 years",
    "200 years",
    "300 years",
    "400 years"
  ],
  correct: 2,
  explanations: [
    "One half-life leaves 50%.",
    "Two half-lives leave 25%.",
    "Three half-lives leave 12.5%, corresponding to 300 years.",
    "Four half-lives leave 6.25%."
  ]
},
{
  question: "Why are radioactive isotopes useful for estimating the age of fossils and rocks?",
  category: "Evolution",
  exam: "Exam 1",
  difficulty: "Medium",
  options: [
    "They decay at predictable rates",
    "They increase in abundance over time",
    "They stop decaying after one half-life",
    "They are unaffected by time"
  ],
  correct: 0,
  explanations: [
    "Predictable decay rates make age estimates possible.",
    "Radioactive isotopes decay rather than increase.",
    "Decay continues beyond one half-life.",
    "Time affects radioactive decay."
  ]
},
{
  question: "A patient receives 40 mg of a drug with a half-life of 4 hours. How much remains after 12 hours?",
  category: "Evolution",
  exam: "Exam 1",
  difficulty: "Medium",
  options: [
    "20 mg",
    "10 mg",
    "5 mg",
    "2.5 mg"
  ],
  correct: 2,
  explanations: [
    "One half-life leaves 20 mg.",
    "Two half-lives leave 10 mg.",
    "Three half-lives leave 5 mg.",
    "Four half-lives would leave 2.5 mg."
  ]
},
{
  question: "Two radioactive isotopes are identical except that one has a shorter half-life. Which isotope decays faster?",
  category: "Evolution",
  exam: "Exam 1",
  difficulty: "Medium",
  options: [
    "The isotope with the longer half-life",
    "The isotope with the shorter half-life",
    "Both decay at the same rate",
    "There is not enough information"
  ],
  correct: 1,
  explanations: [
    "Longer half-lives correspond to slower decay.",
    "Shorter half-lives indicate faster decay.",
    "Their decay rates differ.",
    "The necessary information is provided."
  ]
},
{
  question: "A fossil contains 50% of its original radioactive isotope. What can be concluded?",
  category: "Evolution",
  exam: "Exam 1",
  difficulty: "Hard",
  options: [
    "One half-life has passed",
    "Two half-lives have passed",
    "The fossil is 50 years old",
    "The fossil is twice as old as the isotope"
  ],
  correct: 0,
  explanations: [
    "One half-life leaves 50% of the original amount.",
    "Two half-lives leave 25%.",
    "The actual age depends on the isotope's half-life.",
    "This statement has no meaning."
  ]
},
{
  question: "Which process explains why radioactive isotopes become less abundant over time?",
  category: "Evolution",
  exam: "Exam 1",
  difficulty: "Medium",
  options: [
    "Radioactive decay",
    "Photosynthesis",
    "Diffusion",
    "Natural selection"
  ],
  correct: 0,
  explanations: [
    "Radioactive decay reduces the abundance of unstable isotopes.",
    "Photosynthesis is unrelated.",
    "Diffusion does not change isotope stability.",
    "Natural selection affects populations."
  ]
},
{
  question: "An environmental scientist measures a contaminant with a half-life of 5 years. If 200 units are present today, approximately how many remain after 15 years?",
  category: "Evolution",
  exam: "Exam 1",
  difficulty: "Hard",
  options: [
    "100",
    "50",
    "25",
    "12.5"
  ],
  correct: 2,
  explanations: [
    "One half-life leaves 100.",
    "Two half-lives leave 50.",
    "Three half-lives leave 25.",
    "Four half-lives would leave 12.5."
  ]
},
{
  question: "A student claims that after two half-lives, a radioactive sample has completely disappeared. Which response is most accurate?",
  category: "Evolution",
  exam: "Exam 1",
  difficulty: "Hard",
  options: [
    "The student is correct",
    "25% of the sample remains",
    "50% of the sample remains",
    "12.5% of the sample remains"
  ],
  correct: 1,
  explanations: [
    "Radioactive samples do not disappear after two half-lives.",
    "Two half-lives leave 25% remaining.",
    "One half-life leaves 50%.",
    "Three half-lives leave 12.5%."
  ]
},
{
  question: "Why does radioactive dating become less reliable for extremely old samples?",
  category: "Evolution",
  exam: "Exam 1",
  difficulty: "Hard",
  options: [
    "Too little radioactive isotope remains to measure accurately",
    "Radioactive isotopes stop decaying",
    "Half-lives change over time",
    "Atoms stop aging"
  ],
  correct: 0,
  explanations: [
    "Very old samples may contain only tiny amounts of the original isotope.",
    "Radioactive decay continues indefinitely.",
    "Half-lives are generally constant.",
    "Atoms do not age in this sense."
  ]
}
];
