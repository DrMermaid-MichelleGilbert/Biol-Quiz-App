const prokaryotesQuestions = [
{
    question: "Where is DNA in prokaryotes?",
    category: "Prokaryotes",
    exam: "Exam 1", difficulty:  "Easy",
    options: ["Nucleus", "Nucleoid", "Mitochondria", "Chloroplast"],
    correct: 1,
    explanations: [
      "No nucleus present.",
      "DNA is in nucleoid region.",
      "Incorrect.",
      "Incorrect."
    ]
  },
{
  question: "Which of the following is a defining characteristic of prokaryotic cells?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "Presence of a nucleus",
    "Membrane-bound organelles",
    "Lack of a nucleus",
    "Multicellularity"
  ],
  correct: 2,
  explanations: [
    "Prokaryotes do not have a nucleus.",
    "They lack membrane-bound organelles.",
    "DNA is not enclosed in a nucleus.",
    "Most prokaryotes are unicellular."
  ]
},
{
  question: "What is one advantage of small size in prokaryotes?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Slower reproduction",
    "Reduced nutrient uptake",
    "Higher surface area-to-volume ratio",
    "Inability to adapt"
  ],
  correct: 2,
  explanations: [
    "Prokaryotes reproduce quickly, not slowly.",
    "Their size actually helps nutrient uptake.",
    "This allows efficient exchange with the environment.",
    "Prokaryotes are highly adaptable."
  ]
},
{
  question: "How do prokaryotic cells primarily reproduce?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "Mitosis",
    "Binary fission",
    "Meiosis",
    "Fertilization"
  ],
  correct: 1,
  explanations: [
    "Mitosis occurs in eukaryotic cells.",
    "Prokaryotes reproduce by binary fission.",
    "Meiosis produces gametes in eukaryotes.",
    "Not applicable to prokaryotes."
  ]
},
{
  question: "What happens during binary fission?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Two different cells combine DNA",
    "DNA is copied and the cell splits into two identical cells",
    "Chromosomes line up and separate via spindle fibers",
    "The nucleus divides"
  ],
  correct: 1,
  explanations: [
    "That describes sexual reproduction.",
    "DNA replication followed by cell division.",
    "That is mitosis.",
    "Prokaryotes do not have a nucleus."
  ]
},
{
  question: "Which of the following is a key feature of Gram-positive bacteria?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Thin cell wall",
    "Outer membrane present",
    "Thick peptidoglycan layer",
    "No cell wall"
  ],
  correct: 2,
  explanations: [
    "Incorrect: Gram-positive have thick walls.",
    "Outer membrane is characteristic of Gram-negative bacteria.",
    "Thick peptidoglycan layer defines Gram-positive.",
    "All bacteria have a cell wall."
  ]
},
{
  question: "What is a defining feature of Gram-negative bacteria?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Thick peptidoglycan layer",
    "No membrane structures",
    "Outer membrane and thin cell wall",
    "No cell membrane"
  ],
  correct: 2,
  explanations: [
    "That describes Gram-positive bacteria.",
    "They do have membrane structures.",
    "Gram-negative have an outer membrane and thin peptidoglycan.",
    "All cells have a cell membrane."
  ]
},
{
  question: "Why is the Gram stain useful?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "It identifies viruses",
    "It distinguishes between types of bacterial cell walls",
    "It shows DNA directly",
    "It measures bacterial size"
  ],
  correct: 1,
  explanations: [
    "It is used for bacteria, not viruses.",
    "It distinguishes Gram-positive vs Gram-negative.",
    "It does not directly show DNA.",
    "It is not a measurement tool."
  ]
},
{
  question: "Which process can introduce genetic variation in prokaryotes (even without reproduction)?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Binary fission",
    "Horizontal gene transfer",
    "Mitosis",
    "Protein synthesis"
  ],
  correct: 1,
  explanations: [
    "Binary fission produces identical cells.",
    "DNA can be transferred between cells.",
    "Mitosis does not occur in prokaryotes.",
    "Protein synthesis does not create variation."
  ]
},
{
  question: "Which of the following best describes prokaryotic cells?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "They contain a nucleus",
    "They lack membrane-bound organelles",
    "They are always multicellular",
    "They are larger than eukaryotic cells"
  ],
  correct: 1,
  explanations: [
    "Prokaryotes do not have a nucleus.",
    "They lack membrane-bound organelles.",
    "Most are unicellular.",
    "They are typically smaller."
  ]
},
{
  question: "What role does the cell wall play in bacteria?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "Stores genetic information",
    "Provides structure and protection",
    "Produces proteins",
    "Controls all cell processes"
  ],
  correct: 1,
  explanations: [
    "DNA storage occurs in the nucleoid region.",
    "The wall protects and maintains shape.",
    "Ribosomes produce proteins.",
    "No single structure does all processes."
  ]
},
{
  question: "Which structure is responsible for protein synthesis in prokaryotes?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "Nucleus",
    "Ribosomes",
    "Cell wall",
    "Flagella"
  ],
  correct: 1,
  explanations: [
    "No nucleus in prokaryotes.",
    "Ribosomes synthesize proteins.",
    "Cell wall provides structure.",
    "Flagella aid movement."
  ]
},
{
  question: "Why do Gram-negative bacteria often show greater resistance to antibiotics?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "They lack DNA",
    "They reproduce more slowly",
    "Their outer membrane provides protection",
    "They do not have ribosomes"
  ],
  correct: 2,
  explanations: [
    "All bacteria have DNA.",
    "Reproduction rate is not the main factor.",
    "Outer membrane can block antibiotics.",
    "They do have ribosomes."
  ]
},
{
  question: "Which domain includes prokaryotic organisms?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Eukarya only",
    "Bacteria and Archaea",
    "Protista and Fungi",
    "Plants and Animals"
  ],
  correct: 1,
  explanations: [
    "Eukarya are not prokaryotes.",
    "Prokaryotes are found in Bacteria and Archaea.",
    "Protists and fungi are eukaryotic.",
    "Plants and animals are eukaryotic."
  ]
},
{
  question: "What is the function of the nucleoid region in prokaryotes?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "Protein synthesis",
    "Contains genetic material",
    "Produces energy",
    "Stores nutrients"
  ],
  correct: 1,
  explanations: [
    "Protein synthesis occurs at ribosomes.",
    "The nucleoid region contains DNA.",
    "Energy production occurs at the cell membrane.",
    "Not its primary role."
  ]
},
{
  question: "Which structure allows some prokaryotes to move?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "Ribosomes",
    "Flagella",
    "Cell wall",
    "Nucleoid"
  ],
  correct: 1,
  explanations: [
    "Ribosomes synthesize proteins.",
    "Flagella enable movement.",
    "Cell walls provide structure, not movement.",
    "The nucleoid contains DNA."
  ]
},
{
  question: "What is a major difference between prokaryotic and eukaryotic cells?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "Prokaryotes lack DNA",
    "Prokaryotes lack membrane-bound organelles",
    "Eukaryotes lack ribosomes",
    "Eukaryotes lack cell membranes"
  ],
  correct: 1,
  explanations: [
    "Prokaryotes do have DNA.",
    "They lack membrane-bound organelles.",
    "Eukaryotes have ribosomes.",
    "All cells have membranes."
  ]
},
{
  question: "Which process is responsible for rapid population growth in prokaryotes?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "Meiosis",
    "Binary fission",
    "Sexual reproduction",
    "Mitosis"
  ],
  correct: 1,
  explanations: [
    "Meiosis occurs in eukaryotes.",
    "Binary fission allows rapid reproduction.",
    "Most prokaryotes do not reproduce sexually.",
    "Mitosis does not occur in prokaryotes."
  ]
},
{
  question: "Which of the following best describes horizontal gene transfer?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "DNA passed from parent to offspring",
    "Transfer of DNA between unrelated cells",
    "Mutation of DNA within a cell",
    "Replication of DNA during division"
  ],
  correct: 1,
  explanations: [
    "That is vertical gene transfer.",
    "DNA can be transferred between different cells.",
    "Mutation creates variation within a cell.",
    "Replication copies DNA, but does not transfer between organisms."
  ]
},
{
  question: "Why are prokaryotes considered metabolically diverse?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "They all use oxygen for respiration",
    "They can obtain energy in many different ways",
    "They only perform photosynthesis",
    "They cannot survive in extreme environments"
  ],
  correct: 1,
  explanations: [
    "Not all prokaryotes use oxygen.",
    "Prokaryotes use a wide range of metabolic strategies.",
    "They use many energy sources beyond photosynthesis.",
    "Many prokaryotes thrive in extreme environments."
  ]
},
{
  question: "What role do ribosomes play in prokaryotic cells?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "Store DNA",
    "Provide structure",
    "Synthesize proteins",
    "Move the cell"
  ],
  correct: 2,
  explanations: [
    "DNA is stored in the nucleoid.",
    "Structure is provided by the cell wall.",
    "Ribosomes synthesize proteins.",
    "Movement is typically via flagella."
  ]
},
{
  question: "Which of the following best explains why prokaryotes evolve quickly?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "They have large genomes",
    "They reproduce rapidly and can exchange DNA",
    "They lack genetic variation",
    "They do not experience mutation"
  ],
  correct: 1,
  explanations: [
    "Prokaryotes typically have smaller genomes.",
    "Rapid reproduction + gene transfer accelerates evolution.",
    "They often have significant variation.",
    "Mutations do occur and contribute to evolution."
  ]
},
{
  question: "Which structure protects bacteria and contributes to cell shape?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Easy",
  options: [
    "Ribosome",
    "Cell wall",
    "Flagellum",
    "Nucleoid"
  ],
  correct: 1,
  explanations: [
    "Ribosomes synthesize proteins.",
    "The cell wall provides structure and protection.",
    "Flagella provide movement.",
    "The nucleoid contains DNA."
  ]
},
{
  question: "A bacterial infection is treated with antibiotics, but some bacteria survive and reproduce. What explains this outcome?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "All bacteria became resistant during treatment",
    "Some bacteria already had resistance and survived",
    "Antibiotics caused bacteria to become resistant instantly",
    "Bacteria reproduced more slowly"
  ],
  correct: 1,
  explanations: [
    "Not all bacteria become resistant simultaneously.",
    "Pre-existing resistant bacteria survive and reproduce.",
    "Resistance is not caused directly by antibiotics.",
    "Slower reproduction is not the explanation."
  ]
},
{
  question: "A bacterium is observed moving toward a nutrient source. Which structure is most likely responsible?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Ribosome",
    "Cell wall",
    "Flagellum",
    "Nucleoid"
  ],
  correct: 2,
  explanations: [
    "Ribosomes synthesize proteins.",
    "The cell wall provides structure.",
    "Flagella allow movement.",
    "The nucleoid contains DNA."
  ]
},
{
  question: "A mutation arises in a bacterium that increases its survival in a harsh environment. What will likely happen over generations?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "The mutation disappears immediately",
    "The mutation becomes more common",
    "All bacteria change simultaneously",
    "The mutation affects only one individual permanently"
  ],
  correct: 1,
  explanations: [
    "Beneficial mutations are not immediately lost.",
    "Advantageous traits increase in frequency.",
    "Changes occur across generations, not instantly.",
    "Traits can spread through populations."
  ]
},
{
  question: "If a bacterium gains a gene from another unrelated bacterium, which process has occurred?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Binary fission",
    "Mitosis",
    "Horizontal gene transfer",
    "Mutation"
  ],
  correct: 2,
  explanations: [
    "Binary fission produces identical cells.",
    "Mitosis does not occur in prokaryotes.",
    "DNA transfer between cells is horizontal gene transfer.",
    "Mutation alters existing DNA but does not transfer it between organisms."
  ]
},
{
  question: "A microbiologist finds bacteria with thick cell walls but no outer membrane. What type are they?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Medium",
  options: [
    "Gram-negative",
    "Gram-positive",
    "Eukaryotic",
    "Viruses"
  ],
  correct: 1,
  explanations: [
    "Gram-negative bacteria have an outer membrane.",
    "Gram-positive bacteria have thick peptidoglycan walls.",
    "They are not eukaryotes.",
    "Viruses are not cells."
  ]
},
{
  question: "A bacterial population survives an antibiotic due to random genetic differences already present. What does this illustrate?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Antibiotics induce beneficial mutations",
    "Natural selection acts on existing variation",
    "Bacteria evolve because they need to",
    "All bacteria respond equally to antibiotics"
  ],
  correct: 1,
  explanations: [
    "Mutations are not directed by antibiotics.",
    "Selection favors resistant individuals.",
    "Evolution is not driven by need.",
    "Variation exists among individuals."
  ]
},
{
  question: "A small number of bacteria colonize a new environment. Their allele frequencies differ from the original population. Which mechanism is most responsible?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Natural selection",
    "Genetic drift (founder effect)",
    "Gene flow",
    "Protein synthesis"
  ],
  correct: 1,
  explanations: [
    "Selection requires environmental advantage.",
    "Small populations experience drift.",
    "Gene flow requires movement between populations.",
    "Protein synthesis is not an evolutionary mechanism."
  ]
},
{
  question: "Two bacterial populations become isolated and adapt to different environments. Over time, they become genetically distinct. Which mechanisms are involved?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Only mutation",
    "Mutation, natural selection, and genetic drift",
    "Only reproduction",
    "Only gene flow"
  ],
  correct: 1,
  explanations: [
    "Mutation alone is not sufficient.",
    "Multiple mechanisms drive divergence.",
    "Reproduction alone does not explain differences.",
    "Gene flow would reduce differences."
  ]
},
{
  question: "Which scenario best explains why Gram-negative bacteria can be more resistant to antibiotics?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "They lack DNA",
    "Their outer membrane limits antibiotic access",
    "They do not reproduce",
    "They lack ribosomes"
  ],
  correct: 1,
  explanations: [
    "All bacteria have DNA.",
    "The outer membrane acts as a barrier.",
    "They reproduce rapidly.",
    "They do have ribosomes."
  ]
},
{
  question: "A population of bacteria gains new metabolic abilities by acquiring genes from other species. What is the evolutionary significance?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "It decreases genetic diversity",
    "It slows evolution",
    "It increases adaptability and rapid evolution",
    "It has no effect on survival"
  ],
  correct: 2,
  explanations: [
    "Gene transfer increases diversity.",
    "It often accelerates evolution.",
    "New genes allow new metabolic capabilities.",
    "Such changes often improve survival."
  ]
},
{
  question: "A bacterial strain spreads antibiotic resistance quickly across populations. Which mechanism explains this?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Binary fission",
    "Horizontal gene transfer",
    "Mutation only",
    "Natural selection alone"
  ],
  correct: 1,
  explanations: [
    "Binary fission creates identical cells.",
    "Genes can be transferred directly between cells.",
    "Mutation is slower and less direct.",
    "Selection alone does not spread genes between cells."
  ]
},
{
  question: "Why do Gram-negative bacteria resist antibiotics more effectively?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "They lack DNA",
    "Their outer membrane limits entry",
    "They reproduce slowly",
    "They lack ribosomes"
  ],
  correct: 1,
  explanations: [
    "All bacteria have DNA.",
    "Outer membrane acts as a protective barrier.",
    "They often reproduce quickly.",
    "They do contain ribosomes."
  ]
},
{
  question: "A bacterial population shows rapid evolution in a changing environment. Why?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "They lack genetic variation",
    "They reproduce quickly and exchange genes",
    "They do not mutate",
    "They grow slowly"
  ],
  correct: 1,
  explanations: [
    "They have high variation.",
    "Short generation time and gene transfer accelerate evolution.",
    "Mutations occur frequently.",
    "Rapid growth promotes evolution."
  ]
},
{
  question: "What advantage does a high surface area-to-volume ratio provide?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Slower metabolism",
    "Efficient exchange with environment",
    "Reduced replication",
    "Larger cell size"
  ],
  correct: 1,
  explanations: [
    "Metabolism is typically faster.",
    "Large surface area improves nutrient uptake and waste removal.",
    "It supports rapid reproduction.",
    "Prokaryotes are typically small."
  ]
},
{
  question: "Why is horizontal gene transfer significant evolutionarily?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "It reduces diversity",
    "It allows rapid acquisition of new traits",
    "It prevents mutation",
    "It limits survival"
  ],
  correct: 1,
  explanations: [
    "It increases diversity.",
    "New genes can quickly spread advantageous traits.",
    "Mutation still occurs.",
    "It often enhances survival."
  ]
},
{
  question: "A bacterium lacking a cell wall would most likely:",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Be resistant to osmotic pressure",
    "Be vulnerable to lysis",
    "Have increased structure",
    "Be unable to reproduce"
  ],
  correct: 1,
  explanations: [
    "The wall protects against osmotic pressure.",
    "Without a wall, cells can burst in hypotonic environments.",
    "Structure would decrease.",
    "Reproduction can still occur."
  ]
},
{
  question: "Why do prokaryotes adapt rapidly to antibiotics?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "They lack DNA repair",
    "They reproduce quickly and vary genetically",
    "They avoid mutation",
    "They are multicellular"
  ],
  correct: 1,
  explanations: [
    "DNA repair does exist.",
    "Rapid reproduction and variation drive adaptation.",
    "Mutation is frequent.",
    "They are unicellular."
  ]
},
{
  question: "Which condition would most reduce genetic diversity in bacteria?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "High mutation rate",
    "Frequent gene transfer",
    "Small isolated population",
    "Rapid reproduction"
  ],
  correct: 2,
  explanations: [
    "Mutation increases diversity.",
    "Gene transfer increases diversity.",
    "Small populations reduce diversity via drift.",
    "Rapid reproduction does not inherently reduce diversity."
  ]
},
{
  question: "Why are prokaryotes found in extreme environments?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "They lack metabolism",
    "They have diverse metabolic pathways",
    "They cannot adapt",
    "They grow slowly"
  ],
  correct: 1,
  explanations: [
    "They have complex metabolisms.",
    "Their metabolic diversity allows survival in extreme conditions.",
    "They adapt effectively.",
    "Many grow rapidly."
  ]
},
{
  question: "A bacterium gains the ability to metabolize a new energy source. What is the most likely cause?",
  category: "Prokaryotes",
  exam: "Exam 1", difficulty:  "Hard",
  options: [
    "Loss of DNA",
    "Horizontal gene transfer",
    "Binary fission",
    "Environmental forcing"
  ],
  correct: 1,
  explanations: [
    "DNA loss would remove functions.",
    "New genes can confer new metabolic abilities.",
    "Binary fission copies existing DNA.",
    "Environment selects but does not add genes."
  ]
}
];
