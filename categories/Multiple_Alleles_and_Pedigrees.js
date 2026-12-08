const multipleAllelesAndPedigreesQuestions = [
{
  question: "What is a pedigree?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "A diagram used to trace inheritance through a family",
    "A chromosome map",
    "A Punnett square",
    "A DNA sequence"
  ],
  correct: 0,
  explanations: [
    "Pedigrees track traits across generations of a family.",
    "Chromosome maps show gene locations.",
    "Punnett squares predict offspring probabilities.",
    "DNA sequences describe nucleotide order."
  ]
},
{
  question: "In a pedigree, a square usually represents:",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "A male",
    "A female",
    "A chromosome",
    "A gene"
  ],
  correct: 0,
  explanations: [
    "Squares represent males in standard pedigrees.",
    "Circles represent females.",
    "Pedigree symbols do not represent chromosomes.",
    "Pedigree symbols do not represent individual genes."
  ]
},
{
  question: "In a pedigree, a circle usually represents:",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "A chromosome",
    "A female",
    "A male",
    "A carrier"
  ],
  correct: 1,
  explanations: [
    "A chromosome is not represented by a circle.",
    "Circles represent females in standard pedigrees.",
    "Squares represent males.",
    "Carriers are often indicated by partial shading."
  ]
},
{
  question: "In most pedigree diagrams, a shaded symbol indicates:",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "An affected individual",
    "A carrier only",
    "An unknown individual",
    "A deceased individual"
  ],
  correct: 0,
  explanations: [
    "Shading generally indicates expression of the trait being studied.",
    "Carriers are often indicated differently.",
    "Unknown individuals are usually represented differently.",
    "Death is typically indicated by a slash."
  ]
},
{
  question: "What is a carrier?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "An individual who lacks the gene",
    "An individual carrying a recessive allele without expressing the trait",
    "An affected individual",
    "An individual with a dominant trait"
  ],
  correct: 1,
  explanations: [
    "The gene is still present.",
    "Carriers possess a recessive allele but do not show the recessive phenotype.",
    "Carriers are often unaffected.",
    "Dominance is not required for carrier status."
  ]
},
{
  question: "What is pleiotropy?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "One gene influences multiple traits",
    "Many genes influence one trait",
    "A chromosome mutation",
    "Independent assortment"
  ],
  correct: 0,
  explanations: [
    "Pleiotropy occurs when one gene affects multiple characteristics.",
    "This describes a different genetic concept.",
    "Pleiotropy is not defined as a chromosome mutation.",
    "Independent assortment involves chromosome segregation."
  ]
},
{
  question: "Why can a pleiotropic gene affect multiple traits?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "Its product functions in multiple tissues or processes",
    "The gene is present on every chromosome",
    "The gene replicates itself",
    "The gene prevents meiosis"
  ],
  correct: 0,
  explanations: [
    "One gene product may influence several body systems.",
    "Genes are not present on every chromosome.",
    "Replication does not explain pleiotropy.",
    "Pleiotropy does not prevent meiosis."
  ]
},
{
  question: "A pedigree is most useful for studying:",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "Patterns of inheritance",
    "Protein synthesis",
    "DNA replication",
    "Cellular respiration"
  ],
  correct: 0,
  explanations: [
    "Pedigrees reveal how traits are inherited through generations.",
    "Protein synthesis is not the purpose of pedigrees.",
    "DNA replication is not analyzed using pedigrees.",
    "Pedigrees are not used to study respiration."
  ]
},
{
  question: "Individuals connected by a horizontal line in a pedigree are typically:",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "Siblings",
    "Parents",
    "A mating pair",
    "Identical twins"
  ],
  correct: 2,
  explanations: [
    "Siblings are typically shown beneath a mating pair.",
    "Parents may be part of the mating pair.",
    "A horizontal line usually represents a mating pair.",
    "Twins are shown with a different symbol."
  ]
},
{
  question: "A vertical line descending from a mating pair usually represents:",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Easy",
  options: [
    "Offspring",
    "Mutation",
    "Chromosomes",
    "Dominance"
  ],
  correct: 0,
  explanations: [
    "The line connects parents to offspring.",
    "Mutations are not shown this way.",
    "Pedigrees do not directly show chromosomes.",
    "Dominance is inferred, not represented by a vertical line."
  ]
},
{
  question: "Two unaffected parents have an affected child. Which inheritance pattern is most likely?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "Autosomal dominant",
    "Autosomal recessive",
    "Neither",
    "Pleiotropy"
  ],
  correct: 1,
  explanations: [
    "Dominant traits usually appear in a parent.",
    "Recessive traits can appear when both parents are carriers.",
    "A recessive explanation exists.",
    "Pleiotropy describes gene effects, not inheritance patterns."
  ]
},
{
  question: "An autosomal dominant trait typically appears:",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "In every generation",
    "Only in males",
    "Only in females",
    "Only after skipping generations"
  ],
  correct: 0,
  explanations: [
    "Dominant traits often appear in successive generations.",
    "Autosomal traits affect both sexes.",
    "Autosomal traits affect both sexes.",
    "Skipping generations is more characteristic of recessive traits."
  ]
},
{
  question: "An autosomal recessive trait often:",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "Appears in every generation",
    "Skips generations",
    "Occurs only in males",
    "Occurs only in females"
  ],
  correct: 1,
  explanations: [
    "This is more typical of dominant traits.",
    "Recessive traits may skip generations because carriers are unaffected.",
    "Autosomal traits affect both sexes.",
    "Autosomal traits affect both sexes."
  ]
},
{
  question: "If a recessive disorder appears in a child, what must be true?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "The child inherited a recessive allele from each parent",
    "The child inherited only dominant alleles",
    "One parent lacks the gene",
    "The disorder must be pleiotropic"
  ],
  correct: 0,
  explanations: [
    "Two recessive alleles are required for a recessive phenotype.",
    "Dominant alleles would mask a recessive trait.",
    "The gene must be present in both parents.",
    "Pleiotropy is unrelated."
  ]
},
{
  question: "A carrier of a recessive disorder is usually:",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "Affected",
    "Unaffected",
    "Missing the gene",
    "Homozygous recessive"
  ],
  correct: 1,
  explanations: [
    "Carriers often do not express the recessive phenotype.",
    "Carriers are generally unaffected.",
    "The gene is present.",
    "Carriers are typically heterozygous."
  ]
},
{
  question: "Why are pedigrees useful to geneticists?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "They reveal inheritance patterns over generations",
    "They sequence DNA",
    "They identify protein structure",
    "They replace experiments"
  ],
  correct: 0,
  explanations: [
    "Pedigrees allow inheritance patterns to be analyzed.",
    "DNA sequencing requires different techniques.",
    "Protein structure cannot be determined from pedigrees alone.",
    "Pedigrees complement rather than replace experiments."
  ]
},
{
  question: "A mutation in a pleiotropic gene is most likely to affect:",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "A single trait only",
    "Multiple traits simultaneously",
    "Only chromosome number",
    "Only meiosis"
  ],
  correct: 1,
  explanations: [
    "Pleiotropic genes affect more than one trait.",
    "Multiple characteristics may be affected.",
    "Chromosome number is generally unaffected.",
    "The effects are broader than meiosis alone."
  ]
},
{
  question: "Which observation would strongly suggest a recessive trait?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "Affected offspring born to unaffected parents",
    "An affected parent in every generation",
    "No affected individuals",
    "Only one generation being studied"
  ],
  correct: 0,
  explanations: [
    "This is a classic clue for recessive inheritance.",
    "This pattern is often associated with dominant traits.",
    "No conclusions can be drawn if no affected individuals exist.",
    "More information would be needed."
  ]
},
{
  question: "What is the most likely genotype of an unaffected carrier for a recessive trait?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "AA",
    "Aa",
    "aa",
    "A_ only"
  ],
  correct: 1,
  explanations: [
    "This individual lacks the recessive allele.",
    "Carriers are generally heterozygous.",
    "This genotype would express the recessive phenotype.",
    "This is not a specific genotype."
  ]
},
{
  question: "Pleiotropy helps explain why a single mutation can:",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Medium",
  options: [
    "Influence several body systems",
    "Double chromosome number",
    "Prevent fertilization",
    "Stop DNA replication"
  ],
  correct: 0,
  explanations: [
    "One gene can contribute to multiple biological processes.",
    "Chromosome number is unrelated.",
    "Fertilization is unrelated.",
    "DNA replication generally continues."
  ]
},
{
  question: "A trait appears in every generation and every affected individual has at least one affected parent. Which inheritance pattern is most consistent with this observation?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "Autosomal dominant",
    "Autosomal recessive",
    "Neither",
    "Pleiotropic"
  ],
  correct: 0,
  explanations: [
    "This is a hallmark of dominant inheritance.",
    "Recessive traits commonly skip generations.",
    "A dominant explanation fits the pattern well.",
    "Pleiotropy does not describe inheritance patterns."
  ]
},
{
  question: "A recessive disorder appears in two siblings, but neither parent shows the disorder. What is the most likely explanation?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "Both parents are carriers",
    "Both parents are affected",
    "The trait is dominant",
    "The siblings are unrelated"
  ],
  correct: 0,
  explanations: [
    "Both parents likely carry the recessive allele.",
    "Affected parents would show the phenotype.",
    "Dominant traits typically appear in a parent.",
    "Family relationships are not the issue."
  ]
},
{
  question: "Why might a pleiotropic disorder show symptoms in both the skeletal and cardiovascular systems?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "One gene can influence multiple biological structures",
    "The mutation affects chromosome number",
    "The disorder changes meiosis",
    "The disorder creates new genes"
  ],
  correct: 0,
  explanations: [
    "This is the defining concept of pleiotropy.",
    "Chromosome number is typically unchanged.",
    "Meiosis is not the reason for the multiple symptoms.",
    "Mutations alter genes rather than create new ones."
  ]
},
{
  question: "Which scenario would be least consistent with a dominant trait?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "Affected child from two unaffected parents",
    "Affected parent with affected offspring",
    "Affected individuals in multiple generations",
    "Both sexes affected"
  ],
  correct: 0,
  explanations: [
    "This pattern more commonly suggests recessive inheritance.",
    "This is common for dominant traits.",
    "Dominant traits often appear across generations.",
    "Autosomal dominant traits affect both sexes."
  ]
},
{
  question: "A pedigree shows a trait skipping generations before reappearing. What is the best explanation?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "The trait is likely recessive",
    "The trait is definitely dominant",
    "The trait is not genetic",
    "Meiosis failed"
  ],
  correct: 0,
  explanations: [
    "Carriers can pass recessive alleles without expressing the trait.",
    "Dominant traits usually appear each generation.",
    "The pattern still suggests inheritance.",
    "Meiosis failure is not the simplest explanation."
  ]
},
{
  question: "Why is pedigree analysis useful for studying rare human traits?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "Controlled breeding experiments are often impossible in humans",
    "Humans lack chromosomes",
    "Humans do not show genetic variation",
    "Pedigrees directly sequence DNA"
  ],
  correct: 0,
  explanations: [
    "Family histories provide valuable inheritance information.",
    "Humans have chromosomes.",
    "Humans exhibit extensive variation.",
    "Pedigrees do not sequence DNA."
  ]
},
{
  question: "A mutation affects skin, eyes, and connective tissue simultaneously. Which concept best explains this?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "Pleiotropy",
    "Independent assortment",
    "Segregation",
    "Crossing over"
  ],
  correct: 0,
  explanations: [
    "One gene is affecting multiple traits.",
    "Independent assortment concerns chromosome behavior.",
    "Segregation concerns allele separation.",
    "Crossing over exchanges DNA."
  ]
},
{
  question: "If two unaffected carriers have children, why can a recessive disorder appear unexpectedly?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "A child can inherit the recessive allele from both parents",
    "Dominant alleles disappear",
    "Chromosomes stop assorting",
    "Proteins change the genotype"
  ],
  correct: 0,
  explanations: [
    "A recessive phenotype appears when two recessive alleles are inherited.",
    "Dominant alleles do not disappear.",
    "Chromosome assortment still occurs normally.",
    "Proteins do not alter inheritance patterns."
  ]
},
{
  question: "Why can pleiotropic genes have especially large effects on an organism?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "A single mutation can affect multiple traits",
    "They always change chromosome number",
    "They always produce lethal mutations",
    "They eliminate inheritance"
  ],
  correct: 0,
  explanations: [
    "One gene influencing many traits amplifies the consequences of mutation.",
    "Chromosome number is usually unchanged.",
    "Pleiotropic mutations are not always lethal.",
    "Inheritance still occurs."
  ]
},
{
  question: "A geneticist is trying to determine whether a trait is dominant or recessive. What information from a pedigree is most useful?",
  category: "Multiple Alleles and Pedigrees",
  exam: "Exam 3",
  difficulty: "Hard",
  options: [
    "How the trait appears across multiple generations",
    "The color of the symbols",
    "The size of the pedigree",
    "The age of the paper"
  ],
  correct: 0,
  explanations: [
    "The pattern of inheritance across generations provides critical evidence.",
    "Symbol color itself is not informative beyond indicating affected status.",
    "Pedigree size alone is not sufficient.",
    "The age of the pedigree is irrelevant."
  ]
}
];
