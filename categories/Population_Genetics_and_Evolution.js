const populationGeneticsAndEvolutionQuestions = [
{
  question: "According to the Hardy-Weinberg equation, what does p represent?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Easy",
  options: [
    "Frequency of one allele in the population",
    "Frequency of heterozygotes",
    "Frequency of homozygous recessive individuals",
    "Population size"
  ],
  correct: 0,
  explanations: [
    "p represents the frequency of one allele.",
    "2pq represents heterozygotes.",
    "q² represents homozygous recessive individuals.",
    "Population size is not represented by p."
  ]
},
{
  question: "According to the Hardy-Weinberg equation, what does q represent?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Easy",
  options: [
    "Frequency of the second allele",
    "Frequency of heterozygotes",
    "Mutation rate",
    "Population size"
  ],
  correct: 0,
  explanations: [
    "q represents the frequency of the alternative allele.",
    "2pq represents heterozygotes.",
    "Mutation rate is not represented by q.",
    "Population size is unrelated."
  ]
},
{
  question: "Which equation describes genotype frequencies under Hardy-Weinberg equilibrium?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Easy",
  options: [
    "p² + 2pq + q² = 1",
    "p + q = 2",
    "p² + q² = 1",
    "2p + 2q = 1"
  ],
  correct: 0,
  explanations: [
    "This equation describes genotype frequencies.",
    "Allele frequencies sum to 1, not 2.",
    "This equation omits heterozygotes.",
    "This is incorrect."
  ]
},
{
  question: "If the frequency of allele A is 0.7, what is the frequency of allele a?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Medium",
  options: [
    "0.3",
    "0.5",
    "0.7",
    "1.4"
  ],
  correct: 0,
  explanations: [
    "Because p + q = 1, q = 0.3.",
    "This is incorrect.",
    "This would make the frequencies exceed 1.",
    "Allele frequencies cannot exceed 1."
  ]
},
{
  question: "If p = 0.6 and q = 0.4, what is the expected frequency of homozygous recessive individuals?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Medium",
  options: [
    "0.16",
    "0.24",
    "0.36",
    "0.40"
  ],
  correct: 0,
  explanations: [
    "q² = 0.4² = 0.16.",
    "This is 2pq.",
    "This is p².",
    "This is q."
  ]
},
{
  question: "If p = 0.8 and q = 0.2, what is the expected frequency of heterozygotes?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Medium",
  options: [
    "0.04",
    "0.16",
    "0.32",
    "0.64"
  ],
  correct: 2,
  explanations: [
    "This is q².",
    "This is pq.",
    "2pq = 2(0.8)(0.2) = 0.32.",
    "This is p²."
  ]
},
{
  question: "In a population at Hardy-Weinberg equilibrium, 9% of individuals are homozygous recessive. What is q?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Hard",
  options: [
    "0.09",
    "0.30",
    "0.70",
    "0.91"
  ],
  correct: 1,
  explanations: [
    "This is q².",
    "q = √0.09 = 0.30.",
    "This is p.",
    "This is not an allele frequency."
  ]
},
{
  question: "In a population at Hardy-Weinberg equilibrium, 16% of individuals are homozygous recessive. What is the frequency of the dominant allele?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Hard",
  options: [
    "0.40",
    "0.60",
    "0.80",
    "0.84"
  ],
  correct: 1,
  explanations: [
    "This is q.",
    "q = 0.4, therefore p = 0.6.",
    "This is incorrect.",
    "This is not the allele frequency."
  ]
},
{
  question: "A population contains 36% homozygous dominant individuals. If the population is in Hardy-Weinberg equilibrium, what is p?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Hard",
  options: [
    "0.36",
    "0.60",
    "0.64",
    "0.80"
  ],
  correct: 1,
  explanations: [
    "This is p².",
    "p = √0.36 = 0.60.",
    "This is q² if q = 0.8.",
    "This is incorrect."
  ]
},
{
  question: "Which condition is NOT required for Hardy-Weinberg equilibrium?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Medium",
  options: [
    "Random mating",
    "No natural selection",
    "Infinite mutation rate",
    "No migration"
  ],
  correct: 2,
  explanations: [
    "Random mating is required.",
    "Selection cannot act if equilibrium is maintained.",
    "Mutations should be absent or negligible, not infinite.",
    "Migration disrupts equilibrium."
  ]
},
{
  question: "Which evolutionary force directly violates Hardy-Weinberg equilibrium by favoring certain phenotypes?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Medium",
  options: [
    "Natural selection",
    "Random mating",
    "Population equilibrium",
    "Chromosome replication"
  ],
  correct: 0,
  explanations: [
    "Selection changes allele frequencies.",
    "Random mating supports equilibrium.",
    "Equilibrium is not a force.",
    "Replication alone does not change allele frequencies."
  ]
},
{
  question: "A population's allele frequencies remain unchanged for many generations. This population is most likely:",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Medium",
  options: [
    "Evolving rapidly",
    "At Hardy-Weinberg equilibrium",
    "Experiencing strong selection",
    "Undergoing speciation"
  ],
  correct: 1,
  explanations: [
    "Rapid evolution changes allele frequencies.",
    "Stable allele frequencies define Hardy-Weinberg equilibrium.",
    "Selection changes allele frequencies.",
    "Speciation is not implied."
  ]
},
{
  question: "A population contains 1000 individuals. If q² = 0.25, approximately how many individuals are expected to be homozygous recessive?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Hard",
  options: [
    "25",
    "125",
    "250",
    "750"
  ],
  correct: 2,
  explanations: [
    "This would be 2.5%.",
    "This would be 12.5%.",
    "25% of 1000 = 250 individuals.",
    "This corresponds to 75%."
  ]
},
{
  question: "If q = 0.2, what is the expected percentage of heterozygotes in the population?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Hard",
  options: [
    "4%",
    "16%",
    "32%",
    "64%"
  ],
  correct: 2,
  explanations: [
    "This is q².",
    "This is pq.",
    "2pq = 2(0.8)(0.2) = 0.32 or 32%.",
    "This is p²."
  ]
},
{
  question: "Which observation would provide the strongest evidence that a population is NOT in Hardy-Weinberg equilibrium?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Medium",
  options: [
    "Allele frequencies change from one generation to the next",
    "The population contains heterozygotes",
    "The population contains dominant alleles",
    "The population contains recessive alleles"
  ],
  correct: 0,
  explanations: [
    "Changing allele frequencies indicate evolution and violation of equilibrium.",
    "Heterozygotes are expected under equilibrium.",
    "Dominant alleles may be present under equilibrium.",
    "Recessive alleles may be present under equilibrium."
  ]
},
{
  question: "A population of spotted hyenas has maintained the same allele frequencies for a coat-color gene over 50 generations. Which conclusion is most consistent with this observation?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Hard",
  options: [
    "The population may be in Hardy-Weinberg equilibrium",
    "The population is undergoing rapid evolution",
    "All mutations have stopped",
    "The population contains only one allele"
  ],
  correct: 0,
  explanations: [
    "Stable allele frequencies are consistent with Hardy-Weinberg equilibrium.",
    "Rapid evolution changes allele frequencies.",
    "Mutations are not required to stop completely.",
    "Multiple alleles may still be present."
  ]
},
{
  question: "A small island population of fanfishes is founded by only three individuals. Which evolutionary process is most likely to affect allele frequencies in the new population?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Hard",
  options: [
    "Genetic drift",
    "Photosynthesis",
    "Independent assortment",
    "DNA replication"
  ],
  correct: 0,
  explanations: [
    "Small founder populations are especially susceptible to genetic drift.",
    "Photosynthesis does not alter allele frequencies.",
    "Independent assortment occurs within individuals.",
    "DNA replication does not drive population evolution."
  ]
},
{
  question: "A hurricane drastically reduces the size of a sea turtle population. The surviving individuals have different allele frequencies than the original population. This is an example of:",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Hard",
  options: [
    "The bottleneck effect",
    "Random mating",
    "Gene mapping",
    "Hardy-Weinberg equilibrium"
  ],
  correct: 0,
  explanations: [
    "A dramatic reduction in population size is characteristic of a bottleneck.",
    "Random mating does not reduce population size.",
    "Gene mapping is unrelated.",
    "This event disrupts equilibrium."
  ]
},
{
  question: "A population of orchids experiences strong pollinator preference for purple flowers over white flowers. What evolutionary force is acting on the population?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Medium",
  options: [
    "Natural selection",
    "Genetic drift",
    "Random mating",
    "Cellular respiration"
  ],
  correct: 0,
  explanations: [
    "Differential reproductive success is natural selection.",
    "Genetic drift is random.",
    "Random mating would not favor one phenotype.",
    "Respiration is unrelated."
  ]
},
{
  question: "A population of wolves receives many migrants from a neighboring population. Which Hardy-Weinberg assumption is being violated?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Medium",
  options: [
    "No gene flow",
    "Random mating",
    "Large population size",
    "No selection"
  ],
  correct: 0,
  explanations: [
    "Migration introduces gene flow.",
    "The question focuses on migration.",
    "Population size may be unchanged.",
    "Selection is not described."
  ]
},
{
  question: "Researchers discover that a population of fanfishes with a rare jaw morphology survives better during years of low food availability. What is the most likely long-term outcome?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Hard",
  options: [
    "The allele frequency for the jaw morphology may increase",
    "The trait will disappear immediately",
    "All fanfishes will become genetically identical",
    "Hardy-Weinberg equilibrium will be strengthened"
  ],
  correct: 0,
  explanations: [
    "Selection favors traits that improve survival and reproduction.",
    "Beneficial traits are unlikely to disappear immediately.",
    "Populations do not become genetically identical.",
    "Selection violates Hardy-Weinberg assumptions."
  ]
},
{
  question: "A biologist finds that allele frequencies differ between two populations of prairie dogs. What can be concluded?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Medium",
  options: [
    "The populations have experienced different evolutionary histories",
    "One population lacks DNA",
    "One population cannot reproduce",
    "Hardy-Weinberg equations no longer apply"
  ],
  correct: 0,
  explanations: [
    "Different allele frequencies indicate different evolutionary influences.",
    "Both populations contain DNA.",
    "Reproduction may still occur in both populations.",
    "The equations remain useful."
  ]
},
{
  question: "In a population of beetles, only a few individuals survive a pesticide application. The survivors carry alleles that were previously uncommon. This is an example of:",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Hard",
  options: [
    "Natural selection",
    "Translation",
    "Mitosis",
    "Genetic linkage"
  ],
  correct: 0,
  explanations: [
    "The pesticide is acting as a selective pressure.",
    "Translation is protein synthesis.",
    "Mitosis does not alter allele frequencies.",
    "Linkage is unrelated."
  ]
},
{
  question: "A population of hyenas contains 64% homozygous dominant individuals for a trait. Assuming Hardy-Weinberg equilibrium, what is the frequency of the dominant allele?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Hard",
  options: [
    "0.64",
    "0.80",
    "0.36",
    "0.16"
  ],
  correct: 1,
  explanations: [
    "This is p².",
    "p = √0.64 = 0.80.",
    "This is q².",
    "This is not the allele frequency."
  ]
},
{
  question: "An isolated population of salamanders becomes extremely small. Over time, rare alleles are lost purely by chance. Which process is occurring?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Medium",
  options: [
    "Genetic drift",
    "Natural selection",
    "Gene flow",
    "Random mating"
  ],
  correct: 0,
  explanations: [
    "Random loss of alleles is genetic drift.",
    "Selection requires differences in fitness.",
    "Gene flow involves migration.",
    "Random mating does not remove alleles."
  ]
},
{
  question: "A geneticist observes that mating in a bird population occurs only between individuals with similar plumage colors. Which Hardy-Weinberg assumption is violated?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Hard",
  options: [
    "Random mating",
    "No mutation",
    "No migration",
    "Large population size"
  ],
  correct: 0,
  explanations: [
    "Choosing mates based on phenotype violates random mating.",
    "Mutation is not described.",
    "Migration is not described.",
    "Population size is not discussed."
  ]
},
{
  question: "A population of fanfishes contains 4% homozygous recessive individuals for a trait. Assuming Hardy-Weinberg equilibrium, what is the frequency of the recessive allele?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Hard",
  options: [
    "0.04",
    "0.20",
    "0.40",
    "0.80"
  ],
  correct: 1,
  explanations: [
    "This is q².",
    "q = √0.04 = 0.20.",
    "This is incorrect.",
    "This is incorrect."
  ]
},
{
  question: "A severe drought causes only large-seeded plants to survive and reproduce. Which evolutionary mechanism best explains the resulting change in allele frequencies?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Medium",
  options: [
    "Natural selection",
    "Genetic drift",
    "Random mating",
    "Independent assortment"
  ],
  correct: 0,
  explanations: [
    "Individuals with advantageous traits leave more offspring.",
    "The change is not random.",
    "Random mating is not the key factor.",
    "Independent assortment occurs within individuals."
  ]
},
{
  question: "Researchers compare two populations of fanfishes separated by a deep ocean trench. After thousands of generations, their allele frequencies differ substantially. What is the most likely explanation?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Hard",
  options: [
    "Limited gene flow between populations",
    "Identical evolutionary pressures",
    "Perfect Hardy-Weinberg equilibrium",
    "Absence of mutation"
  ],
  correct: 0,
  explanations: [
    "Geographic barriers often restrict gene flow.",
    "Identical pressures would tend to reduce differences.",
    "Different allele frequencies suggest evolutionary change.",
    "Mutation is not the primary explanation."
  ]
},
{
  question: "A population initially meets all Hardy-Weinberg assumptions. A new predator is introduced and begins preferentially consuming brightly colored individuals. What is the most likely result?",
  category: "Population Genetics and Evolution",
  exam: "Exam 5",
  difficulty: "Hard",
  options: [
    "Allele frequencies may change over time",
    "The population must remain in equilibrium",
    "All mutations stop occurring",
    "Chromosome number changes immediately"
  ],
  correct: 0,
  explanations: [
    "Selection imposed by the predator can alter allele frequencies.",
    "Predation violates Hardy-Weinberg assumptions.",
    "Mutation still occurs.",
    "Chromosome number is not directly affected."
  ]
}
];
