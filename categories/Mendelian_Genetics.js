const mendelianGeneticsQuestions = [
{
  question: "Who is known as the 'Father of Genetics'?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "Charles Darwin",
    "Gregor Mendel",
    "James Watson",
    "Louis Pasteur"
  ],
  correct: 1,
  explanations: [
    "Darwin developed the theory of evolution by natural selection.",
    "Gregor Mendel's pea plant experiments laid the foundation for genetics.",
    "Watson helped determine the structure of DNA.",
    "Pasteur made important contributions to microbiology."
  ]
},
{
  question: "What is a gene?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "A chromosome",
    "A segment of DNA that influences a trait",
    "A protein",
    "A cell"
  ],
  correct: 1,
  explanations: [
    "Chromosomes contain many genes.",
    "A gene is a segment of DNA associated with a trait.",
    "Proteins are often produced from genes.",
    "Cells contain genes but are not genes."
  ]
},
{
  question: "What is an allele?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "A version of a gene",
    "A chromosome",
    "A protein",
    "A gamete"
  ],
  correct: 0,
  explanations: [
    "Alleles are alternative forms of the same gene.",
    "Chromosomes contain many genes.",
    "Proteins are products of gene expression.",
    "Gametes carry alleles but are not alleles themselves."
  ]
},
{
  question: "What is a genotype?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "An organism's physical appearance",
    "An organism's allele combination",
    "A type of chromosome",
    "A reproductive cell"
  ],
  correct: 1,
  explanations: [
    "Physical appearance is the phenotype.",
    "Genotype refers to the alleles an organism possesses.",
    "A genotype is not a chromosome type.",
    "Gametes are reproductive cells."
  ]
},
{
  question: "What is a phenotype?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "An organism's observable traits",
    "The DNA sequence of a gene",
    "The chromosome number",
    "A type of allele"
  ],
  correct: 0,
  explanations: [
    "Phenotype refers to observable characteristics.",
    "DNA sequence contributes to phenotype but is not the phenotype itself.",
    "Chromosome number is not a phenotype.",
    "Alleles contribute to phenotype."
  ]
},
{
  question: "What does it mean if an organism is homozygous?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "It has two different alleles",
    "It has two identical alleles",
    "It has one chromosome",
    "It lacks a gene"
  ],
  correct: 1,
  explanations: [
    "This describes heterozygous.",
    "Homozygous means possessing two identical alleles.",
    "Chromosome number is unrelated.",
    "The gene is still present."
  ]
},
{
  question: "What does it mean if an organism is heterozygous?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "It has two different alleles",
    "It has two identical alleles",
    "It lacks chromosomes",
    "It has four alleles"
  ],
  correct: 0,
  explanations: [
    "Heterozygous means carrying two different alleles.",
    "That describes homozygous.",
    "Chromosomes are still present.",
    "Organisms typically have two alleles per gene."
  ]
},
{
  question: "If T represents a dominant allele and t represents a recessive allele, which genotype is homozygous dominant?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "TT",
    "Tt",
    "tt",
    "tT"
  ],
  correct: 0,
  explanations: [
    "TT contains two dominant alleles.",
    "Tt is heterozygous.",
    "tt is homozygous recessive.",
    "tT is also heterozygous."
  ]
},
{
  question: "Which genotype is homozygous recessive?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "TT",
    "Tt",
    "tt",
    "TTT"
  ],
  correct: 2,
  explanations: [
    "TT is homozygous dominant.",
    "Tt is heterozygous.",
    "tt contains two recessive alleles.",
    "This is not a typical diploid genotype."
  ]
},
{
  question: "A dominant allele will be expressed when:",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "At least one dominant allele is present",
    "Two recessive alleles are present",
    "No alleles are present",
    "Only during meiosis"
  ],
  correct: 0,
  explanations: [
    "Dominant alleles affect phenotype when present.",
    "Two recessive alleles produce the recessive phenotype.",
    "Genes are present in normal cells.",
    "Dominance is not limited to meiosis."
  ]
},
{
  question: "A heterozygous tall plant (Tt) is crossed with a homozygous recessive short plant (tt). What percentage of offspring are expected to be short?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "0%",
    "25%",
    "50%",
    "100%"
  ],
  correct: 2,
  explanations: [
    "Some offspring will be short.",
    "A Punnett square predicts more than 25% short offspring.",
    "Tt × tt produces 50% tt offspring.",
    "Not all offspring are short."
  ]
},
{
  question: "Two heterozygous parents (Aa × Aa) produce offspring. What is the probability of genotype aa?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "25%",
    "50%",
    "75%",
    "100%"
  ],
  correct: 0,
  explanations: [
    "A Punnett square predicts 1 out of 4 offspring will be aa.",
    "Half are not expected to be aa.",
    "This is too high.",
    "Not all offspring receive aa."
  ]
},
{
  question: "Two heterozygous parents (Aa × Aa) produce offspring. Which genotype is expected most frequently?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "AA",
    "Aa",
    "aa",
    "All equally often"
  ],
  correct: 1,
  explanations: [
    "AA occurs 1 out of 4 times.",
    "Aa occurs 2 out of 4 times.",
    "aa occurs 1 out of 4 times.",
    "The genotypes are not equally frequent."
  ]
},
{
  question: "A homozygous dominant plant (TT) is crossed with a homozygous recessive plant (tt). What genotype will all offspring have?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "TT",
    "Tt",
    "tt",
    "50% TT and 50% tt"
  ],
  correct: 1,
  explanations: [
    "Offspring inherit one allele from each parent.",
    "All offspring receive T from one parent and t from the other.",
    "No offspring receive two recessive alleles.",
    "This is not the predicted outcome."
  ]
},
{
  question: "If B is dominant for black fur and b is recessive for white fur, what phenotype is expected for genotype Bb?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "White fur",
    "Black fur",
    "Gray fur",
    "Both colors equally"
  ],
  correct: 1,
  explanations: [
    "White fur requires bb.",
    "The dominant allele B determines the phenotype.",
    "Gray fur is not indicated here.",
    "Dominance results in the black phenotype."
  ]
},
{
  question: "What percentage of offspring from a TT × tt cross are expected to show the dominant phenotype?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "0%",
    "25%",
    "50%",
    "100%"
  ],
  correct: 3,
  explanations: [
    "This cross produces dominant phenotypes.",
    "Too few.",
    "Too few.",
    "All offspring are Tt and express the dominant phenotype."
  ]
},
{
  question: "A cross between Aa and aa produces what percentage of heterozygous offspring?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "0%",
    "25%",
    "50%",
    "100%"
  ],
  correct: 2,
  explanations: [
    "Some offspring are heterozygous.",
    "The Punnett square predicts more than this.",
    "Two of four outcomes are Aa.",
    "Not all offspring are heterozygous."
  ]
},
{
  question: "A trait is recessive. When will the recessive phenotype be expressed?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "Whenever one recessive allele is present",
    "Only when two recessive alleles are present",
    "Only during meiosis",
    "Whenever a dominant allele is present"
  ],
  correct: 1,
  explanations: [
    "One recessive allele is often masked by dominance.",
    "Recessive phenotypes typically require two recessive alleles.",
    "Phenotypes are not limited to meiosis.",
    "Dominant alleles mask recessive effects."
  ]
},
{
  question: "A Punnett square is primarily used to:",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "Measure chromosome length",
    "Predict possible offspring genotypes",
    "Determine protein structure",
    "Identify mutations"
  ],
  correct: 1,
  explanations: [
    "Chromosome length is not the purpose.",
    "Punnett squares predict inheritance outcomes.",
    "Protein structure is not their purpose.",
    "They do not directly identify mutations."
  ]
},
{
  question: "A cross produces offspring with genotypes AA, Aa, Aa, and aa. What percentage show the dominant phenotype?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "25%",
    "50%",
    "75%",
    "100%"
  ],
  correct: 2,
  explanations: [
    "More than one genotype expresses the dominant phenotype.",
    "Too low.",
    "AA and both Aa offspring show the dominant phenotype.",
    "One offspring expresses the recessive phenotype."
  ]
},
{
  question: "Two plants with genotype Tt are crossed. What proportion of offspring are expected to be homozygous?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "25%",
    "50%",
    "75%",
    "100%"
  ],
  correct: 1,
  explanations: [
    "Only one quarter are TT.",
    "TT and tt together make up half of the offspring.",
    "This is too high.",
    "Not all offspring are homozygous."
  ]
},
{
  question: "Two parents show a dominant phenotype but have a child showing a recessive phenotype. What must be true?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "Both parents are heterozygous",
    "Both parents are homozygous dominant",
    "One parent lacks the gene",
    "The child is heterozygous"
  ],
  correct: 0,
  explanations: [
    "Both parents must carry the recessive allele.",
    "AA × AA cannot produce recessive offspring.",
    "The gene must be present.",
    "A recessive phenotype requires two recessive alleles."
  ]
},
{
  question: "Which parental cross cannot produce offspring with genotype aa?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "Aa × Aa",
    "Aa × aa",
    "AA × Aa",
    "aa × Aa"
  ],
  correct: 2,
  explanations: [
    "This cross can produce aa.",
    "This cross can produce aa.",
    "No parent contributes two recessive alleles in the same offspring.",
    "This cross can produce aa."
  ]
},
{
  question: "A dominant phenotype appears in every offspring from a cross. Which parental cross is most likely?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "TT × tt",
    "Tt × tt",
    "Tt × Tt",
    "tt × tt"
  ],
  correct: 0,
  explanations: [
    "All offspring are Tt and show the dominant phenotype.",
    "Half would be recessive.",
    "Some recessive offspring would occur.",
    "All offspring would be recessive."
  ]
},
{
  question: "A white-flowered plant is known to have genotype rr. What can be concluded?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "The plant is heterozygous",
    "The trait is dominant",
    "The plant is homozygous recessive",
    "The plant must produce only white offspring"
  ],
  correct: 2,
  explanations: [
    "rr is not heterozygous.",
    "The recessive phenotype is being expressed.",
    "Two recessive alleles make the genotype homozygous recessive.",
    "Offspring phenotype depends on the other parent."
  ]
},
{
  question: "Why did Mendel study many offspring across generations?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "To identify inheritance patterns",
    "To sequence DNA",
    "To observe chromosomes directly",
    "To study mitosis"
  ],
  correct: 0,
  explanations: [
    "Large numbers helped reveal predictable inheritance patterns.",
    "DNA sequencing did not exist in Mendel's time.",
    "Chromosomes were not the primary focus of his experiments.",
    "His work focused on heredity."
  ]
},
{
  question: "If a heterozygous individual produces gametes, what alleles can appear in those gametes?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "Only the dominant allele",
    "Only the recessive allele",
    "Both alleles can appear in different gametes",
    "Neither allele appears"
  ],
  correct: 2,
  explanations: [
    "Both alleles are represented among gametes.",
    "Both are possible.",
    "Each gamete receives one of the two alleles.",
    "Gametes must contain an allele."
  ]
},
{
  question: "Which statement best distinguishes genotype from phenotype?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "Genotype refers to allele combinations, phenotype refers to observable traits",
    "Genotype and phenotype mean the same thing",
    "Phenotype refers to DNA sequence only",
    "Genotype refers only to appearance"
  ],
  correct: 0,
  explanations: [
    "This is the correct distinction.",
    "They describe different concepts.",
    "Phenotype refers to expressed traits.",
    "Genotype refers to inherited alleles."
  ]
},
{
  question: "What is the genotype of an organism that carries one dominant and one recessive allele?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "Homozygous dominant",
    "Homozygous recessive",
    "Heterozygous",
    "Diploid"
  ],
  correct: 2,
  explanations: [
    "This requires two dominant alleles.",
    "This requires two recessive alleles.",
    "One dominant and one recessive allele defines heterozygosity.",
    "Diploid refers to chromosome sets."
  ]
},
{
  question: "Which genotype will always express a recessive phenotype?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "AA",
    "Aa",
    "aa",
    "A_"
  ],
  correct: 2,
  explanations: [
    "AA expresses the dominant phenotype.",
    "Aa expresses the dominant phenotype.",
    "Two recessive alleles are required for a recessive phenotype.",
    "A_ indicates at least one dominant allele."
  ]
},
{
  question: "A tall plant has genotype Tt. What can be concluded about its phenotype?",
  category: "Mendelian Genetics",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "Tall",
    "Short",
    "Cannot be determined",
    "Both tall and short"
  ],
  correct: 0,
  explanations: [
    "The dominant allele determines the phenotype.",
    "Short requires tt.",
    "The phenotype can be determined.",
    "The plant expresses one phenotype."
  ]
}
];
