const eukaryotesQuestions = [
{
  question: "Which of the following is a defining characteristic of eukaryotic cells?",
  category: "Eukaryotes",
  exam: "Exam 1", difficulty: "Easy",
  options: [
    "DNA is located in a nucleoid region",
    "They lack membrane-bound organelles",
    "Their DNA is enclosed within a nucleus",
    "They reproduce only by binary fission"
  ],
  correct: 2,
  explanations: [
    "Nucleoids are found in prokaryotes and are non-membrane-bound regions that house a cell's genetic material.",
    "Eukaryotes contain membrane-bound organelles.",
    "The nucleus houses the cell's genetic material.",
    "Binary fission is characteristic of prokaryotes and involves a form of asexual reproduction where a parent cell divides into two new identical cells."
  ]
},
{
  question: "Which organelle contains the genetic material of a eukaryotic cell?",
  category: "Eukaryotes",
  exam: "Exam 1", difficulty: "Easy",
  options: [
    "Golgi apparatus",
    "Nucleus",
    "Ribosome",
    "Lysosome"
  ],
  correct: 1,
  explanations: [
    "The Golgi modifies and packages proteins.",
    "The nucleus contains chromosomes and DNA.",
    "Ribosomes synthesize proteins.",
    "Lysosomes digest cellular materials."
  ]
},
{
  question: "What is the primary function of ribosomes?",
  category: "Eukaryotes",
  exam: "Exam 1", difficulty: "Easy",
  options: [
    "Energy production",
    "Protein synthesis",
    "DNA storage",
    "Lipid digestion"
  ],
  correct: 1,
  explanations: [
    "Mitochondria produce most cellular ATP.",
    "Ribosomes assemble proteins.",
    "DNA is primarily stored in the nucleus.",
    "Lipids are not digested by ribosomes."
  ]
},
{
  question: "Which organelle is known as the 'powerhouse of the cell' and is know for its extraordinary capacity to produce ATP?",
  category: "Eukaryotes",
  exam: "Exam 1", difficulty: "Easy",
  options: [
    "Golgi apparatus",
    "Mitochondrion",
    "Lysosome",
    "Vacuole"
  ],
  correct: 1,
  explanations: [
    "The Golgi packages proteins.",
    "Mitochondria generate the most ATP.",
    "Lysosomes digest materials.",
    "Vacuoles primarily store substances."
  ]
},
{
  question: "Which structure is present in both prokaryotic and eukaryotic cells?",
  category: "Eukaryotes",
  exam: "Exam 1", difficulty: "Medium",
  options: [
    "Nucleus",
    "Mitochondrion",
    "Ribosome",
    "Golgi apparatus"
  ],
  correct: 2,
  explanations: [
    "Only eukaryotes contain nuclei.",
    "Mitochondria are absent from prokaryotes.",
    "All cells contain ribosomes.",
    "Golgi apparatus is found only in eukaryotes."
  ]
},
{
  question: "What is the primary role of the cell membrane?",
  category: "Eukaryotes",
  exam: "Exam 1", difficulty: "Medium",
  options: [
    "Protein synthesis",
    "Control movement of substances into and out of the cell",
    "Store genetic material",
    "Generate ATP"
  ],
  correct: 1,
  explanations: [
    "Proteins are made at ribosomes.",
    "The plasma membrane selectively regulates transport.",
    "Genetic material is primarily stored in the nucleus.",
    "ATP production mainly occurs in mitochondria."
  ]
},
{
  question: "Proteins destined for secretion are most likely modified and packaged by which organelle?",
  category: "Eukaryotes",
  exam: "Exam 1", difficulty: "Medium",
  options: [
    "Golgi apparatus",
    "Nucleus",
    "Lysosome",
    "Centrosome"
  ],
  correct: 0,
  explanations: [
    "The Golgi modifies, sorts, and packages proteins.",
    "The nucleus stores DNA.",
    "Lysosomes digest materials.",
    "Centrosomes organize microtubules."
  ]
},
{
  question: "A cell lacking mitochondria would most directly have difficulty with:",
  category: "Eukaryotes",
  exam: "Exam 1", difficulty: "Medium",
  options: [
    "Protein synthesis",
    "ATP production",
    "DNA replication",
    "Cell signaling"
  ],
  correct: 1,
  explanations: [
    "Ribosomes perform protein synthesis.",
    "Mitochondria produce the most ATP and fuel eukaryotic cells.",
    "DNA replication occurs in the nucleus.",
    "Cell signaling can occur without mitochondria."
  ]
},
{
  question: "A toxin disrupts the function of the rough endoplasmic reticulum. Which cellular process would be affected first?",
  category: "Eukaryotes",
  exam: "Exam 1", difficulty: "Hard",
  options: [
    "Synthesis of membrane and secreted proteins",
    "ATP production",
    "DNA replication",
    "Digestion of cellular waste"
  ],
  correct: 0,
  explanations: [
    "The rough ER contains ribosomes that synthesize membrane and secreted proteins.",
    "ATP production occurs primarily in mitochondria.",
    "DNA replication occurs in the nucleus.",
    "Lysosomes digest cellular waste."
  ]
},
{
  question: "A scientist observes a cell with a nucleus, mitochondria, and Golgi apparatus. What can be concluded?",
  category: "Eukaryotes",
  exam: "Exam 1", difficulty: "Hard",
  options: [
    "The cell is prokaryotic",
    "The cell is eukaryotic",
    "The cell is bacterial",
    "The cell lacks compartmentalization"
  ],
  correct: 1,
  explanations: [
    "Prokaryotes lack these membrane-bound organelles.",
    "These structures are characteristic of eukaryotic cells.",
    "Bacteria are prokaryotic.",
    "The organelles indicate compartmentalization."
  ]
},
{
  question: "Why is compartmentalization considered an advantage of eukaryotic cells?",
  category: "Eukaryotes",
  exam: "Exam 1", difficulty: "Hard",
  options: [
    "It eliminates the need for enzymes",
    "It allows specialized cellular processes to occur efficiently",
    "It prevents cells from growing",
    "It removes the need for genetic material"
  ],
  correct: 1,
  explanations: [
    "Enzymes are still required.",
    "Organelles create specialized environments for cellular functions.",
    "Compartmentalization does not prevent growth.",
    "All cells require genetic material."
  ]
},
{
  question: "A mutation causes lysosomes to lose function. Which outcome is most likely?",
  category: "Eukaryotes",
  exam: "Exam 1", difficulty: "Hard",
  options: [
    "Accumulation of cellular waste and damaged components",
    "Loss of DNA storage",
    "Reduced transcription",
    "Failure of chromosome replication"
  ],
  correct: 0,
  explanations: [
    "Lysosomes break down waste and damaged cellular structures.",
    "DNA storage occurs in the nucleus.",
    "Transcription is not the primary function of lysosomes.",
    "Chromosome replication occurs independently of lysosomes."
  ]
},
{
  question: "Which statement best explains why eukaryotic cells are generally larger than prokaryotic cells?",
  category: "Eukaryotes",
  exam: "Exam 1", difficulty: "Hard",
  options: [
    "They lack internal organization",
    "Their membrane-bound organelles support efficient cellular function despite larger size",
    "They do not require nutrient exchange",
    "They contain fewer biochemical reactions"
  ],
  correct: 1,
  explanations: [
    "Eukaryotic cells are highly organized internally.",
    "Compartmentalization helps overcome challenges associated with larger size by boosting the efficiency of biological processes.",
    "All cells require nutrient exchange.",
    "Eukaryotic cells perform many biochemical reactions."
  ]
},
{
  question: "Which structure separates the contents of a eukaryotic cell from its external environment?",
  category: "Eukaryotes",
  exam: "Exam 1", difficulty: "Easy",
  options: [
    "Cell membrane",
    "Nucleus",
    "Golgi apparatus",
    "Ribosome"
  ],
  correct: 0,
  explanations: [
    "The cell membrane forms the boundary of the cell.",
    "The nucleus contains DNA.",
    "The Golgi packages proteins.",
    "Ribosomes synthesize proteins."
  ]
},
{
  question: "Which organelle contains digestive enzymes that break down worn-out cellular components?",
  category: "Eukaryotes",
  exam: "Exam 1",  difficulty: "Easy",
  options: [
    "Lysosome",
    "Mitochondrion",
    "Nucleolus",
    "Golgi apparatus"
  ],
  correct: 0,
  explanations: [
    "Lysosomes digest cellular waste and damaged structures.",
    "Mitochondria generate ATP.",
    "The nucleolus produces ribosomal components.",
    "The Golgi modifies and packages proteins."
  ]
},
{
  question: "A protein is synthesized for secretion from the cell. Which pathway will it most likely follow?",
  category: "Eukaryotes",
  exam: "Exam 1",
  difficulty: "Medium",
  options: [
    "Rough ER → Golgi apparatus → cell membrane",
    "Nucleus → lysosome → cell membrane",
    "Golgi apparatus → nucleus → rough ER",
    "Mitochondrion → Golgi apparatus → cell membrane"
  ],
  correct: 0,
  explanations: [
    "Secreted proteins move through the endomembrane system.",
    "The nucleus and lysosomes are not the primary secretory pathway.",
    "This sequence is incorrect.",
    "Mitochondria are not involved in protein secretion."
  ]
},
{
  question: "Why are membrane-bound organelles advantageous in eukaryotic cells?",
  category: "Eukaryotes",
  exam: "Exam 1",
  difficulty: "Medium",
  options: [
    "They eliminate the need for enzymes",
    "They allow incompatible cellular processes to occur simultaneously",
    "They remove DNA from the cell",
    "They make cells smaller"
  ],
  correct: 1,
  explanations: [
    "Enzymes are still essential.",
    "Compartmentalization increases efficiency and organization.",
    "Eukaryotic cells retain DNA in the nucleus.",
    "Organelles do not function by reducing cell size."
  ]
},
{
  question: "A cell has an unusually large number of mitochondria. What can be inferred about the cell?",
  category: "Eukaryotes",
  exam: "Exam 1",
  difficulty: "Medium",
  options: [
    "It likely has high energy demands",
    "It cannot synthesize proteins",
    "It lacks a nucleus",
    "It performs binary fission"
  ],
  correct: 0,
  explanations: [
    "Cells requiring large amounts of ATP often contain many mitochondria.",
    "Protein synthesis occurs via ribosomes.",
    "Eukaryotic cells generally possess nuclei.",
    "Binary fission is a prokaryotic reproductive process."
  ]
},
{
  question: "A mutation prevents vesicles from fusing with the Golgi apparatus. Which process would be most directly affected?",
  category: "Eukaryotes",
  exam: "Exam 1",
  difficulty: "Hard",
  options: [
    "Protein processing and sorting",
    "DNA replication",
    "Transcription",
    "Chromosome segregation"
  ],
  correct: 0,
  explanations: [
    "The Golgi receives and processes proteins delivered by transport vesicles.",
    "DNA replication occurs in the nucleus.",
    "Transcription occurs in the nucleus.",
    "Chromosome segregation occurs during cell division."
  ]
},
{
  question: "According to the endosymbiotic theory, mitochondria and chloroplasts originated from:",
  category: "Eukaryotes",
  exam: "Exam 1",
  difficulty: "Easy",
  options: [
    "The nucleus of an ancestral cell",
    "Free-living prokaryotes engulfed by another cell",
    "The Golgi apparatus",
    "Fragments of the cell membrane"
  ],
  correct: 1,
  explanations: [
    "The nucleus is not proposed to be the origin of these organelles.",
    "Endosymbiotic theory proposes that mitochondria and chloroplasts were once free-living prokaryotes.",
    "The Golgi apparatus did not give rise to these organelles.",
    "Cell membranes alone do not explain their origin."
  ]
},
{
  question: "Which observation provides evidence supporting the endosymbiotic theory?",
  category: "Eukaryotes",
  exam: "Exam 1",
  difficulty: "Medium",
  options: [
    "Mitochondria contain their own DNA",
    "Mitochondria are surrounded by a single membrane",
    "All eukaryotic cells contain chloroplasts",
    "Mitochondria lack ribosomes"
  ],
  correct: 0,
  explanations: [
    "Mitochondria possess their own circular DNA, supporting a prokaryotic ancestry.",
    "Mitochondria actually have two membranes.",
    "Many eukaryotic cells do not contain chloroplasts.",
    "Mitochondria contain ribosomes."
  ]
},
{
  question: "A scientist discovers a newly described organelle. The organelle contains circular DNA, reproduces independently by a process similar to binary fission, and possesses ribosomes resembling those of bacteria. What is the strongest conclusion?",
  category: "Eukaryotes",
  exam: "Exam 1",
  difficulty: "Hard",
  options: [
    "The organelle likely arose through endosymbiosis",
    "The organelle is part of the Golgi apparatus",
    "The organelle evolved from the nucleus",
    "The organelle is not associated with ATP production"
  ],
  correct: 0,
  explanations: [
    "These characteristics are classic evidence supporting an endosymbiotic origin.",
    "The Golgi apparatus lacks its own DNA and ribosomes.",
    "The nucleus does not reproduce by binary fission.",
    "The evidence provided does not address ATP production."
  ]
},
{
  question: "What is the primary function of the cytoskeleton in eukaryotic cells?",
  category: "Eukaryotes",
  exam: "Exam 1",
  difficulty: "Easy",
  options: [
    "Store genetic information",
    "Provide structural support and organization",
    "Produce ATP",
    "Digest cellular waste"
  ],
  correct: 1,
  explanations: [
    "DNA is stored primarily in the nucleus.",
    "The cytoskeleton helps maintain cell shape and organization.",
    "ATP production occurs primarily in mitochondria.",
    "Lysosomes digest cellular waste."
  ]
},
{
  question: "A cell loses the ability to maintain its shape and transport materials internally. Which structure is most likely affected?",
  category: "Eukaryotes",
  exam: "Exam 1",
  difficulty: "Medium",
  options: [
    "Cytoskeleton",
    "Golgi apparatus",
    "Nucleus",
    "Cell membrane"
  ],
  correct: 0,
  explanations: [
    "The cytoskeleton helps maintain cell shape and serves as tracks for intracellular transport.",
    "The Golgi modifies and packages proteins.",
    "The nucleus stores genetic material.",
    "The cell membrane regulates movement into and out of the cell."
  ]
},
{
  question: "Why is the cytoskeleton important for vesicle movement within eukaryotic cells?",
  category: "Eukaryotes",
  exam: "Exam 1",
  difficulty: "Hard",
  options: [
    "It produces ATP for vesicles",
    "It provides tracks along which motor proteins transport vesicles",
    "It digests vesicles after transport",
    "It packages proteins into vesicles"
  ],
  correct: 1,
  explanations: [
    "ATP is produced primarily by mitochondria.",
    "Motor proteins move vesicles along cytoskeletal filaments.",
    "Lysosomes digest materials rather than transport them.",
    "Protein packaging occurs through the endomembrane system."
  ]
},
{
  question: "A mutation disrupts the assembly of microtubules. Which cellular process would be most directly affected?",
  category: "Eukaryotes",
  exam: "Exam 1",
  difficulty: "Hard",
  options: [
    "Chromosome movement during cell division",
    "DNA replication",
    "Transcription",
    "Protein synthesis at ribosomes"
  ],
  correct: 0,
  explanations: [
    "Microtubules form spindle fibers that move chromosomes during cell division.",
    "DNA replication occurs within the nucleus.",
    "Transcription produces RNA from DNA.",
    "Protein synthesis occurs at ribosomes."
  ]
},
{
  question: "What is the purpose of cell signaling?",
  category: "Eukaryotes",
  exam: "Exam 1",
  difficulty: "Easy",
  options: [
    "To allow cells to communicate and respond to their environment",
    "To generate ATP",
    "To replicate DNA",
    "To digest cellular components"
  ],
  correct: 0,
  explanations: [
    "Cell signaling allows cells to communicate and coordinate responses.",
    "ATP production occurs primarily in mitochondria.",
    "DNA replication occurs within the nucleus.",
    "Digestion of cellular components is performed by lysosomes."
  ]
},
{
  question: "What role does a receptor play in cell signaling?",
  category: "Eukaryotes",
  exam: "Exam 1",
  difficulty: "Medium",
  options: [
    "Produces signaling molecules",
    "Receives and detects signaling molecules",
    "Stores genetic information",
    "Packages proteins"
  ],
  correct: 1,
  explanations: [
    "Signaling molecules are typically produced elsewhere.",
    "Receptors recognize and bind specific signaling molecules.",
    "Genetic information is stored in the nucleus.",
    "Protein packaging is performed by the Golgi apparatus."
  ]
},
{
  question: "A hormone binds to a receptor on the surface of a cell. What is the most likely outcome?",
  category: "Eukaryotes",
  exam: "Exam 1",
  difficulty: "Medium",
  options: [
    "The cell receives information and may alter its behavior",
    "The receptor is converted into DNA",
    "The nucleus leaves the cell",
    "ATP production immediately stops"
  ],
  correct: 0,
  explanations: [
    "Signaling molecules trigger cellular responses after receptor binding.",
    "Receptors are not converted into DNA.",
    "The nucleus remains within the cell.",
    "ATP production does not automatically stop."
  ]
},
{
  question: "Why is receptor specificity important in cell signaling?",
  category: "Eukaryotes",
  exam: "Exam 1",
  difficulty: "Hard",
  options: [
    "It ensures that only appropriate target cells respond to a signal",
    "It prevents cells from producing proteins",
    "It eliminates the need for communication between cells",
    "It allows all cells to respond identically"
  ],
  correct: 0,
  explanations: [
    "Specific receptors ensure signals produce responses only in appropriate cells.",
    "Protein production still occurs normally.",
    "Cells continue to communicate extensively.",
    "Different cell types often respond differently to the same signal."
  ]
},
{
  question: "A mutation alters the shape of a cell's receptor so that the signaling molecule can no longer bind. What is the most likely consequence?",
  category: "Eukaryotes",
  exam: "Exam 1",
  difficulty: "Hard",
  options: [
    "The signaling pathway may fail to activate",
    "The cell immediately divides",
    "The nucleus is destroyed",
    "The cell gains a new organelle"
  ],
  correct: 0,
  explanations: [
    "Without signal recognition, downstream signaling may not occur.",
    "Cell division is not an automatic consequence.",
    "The nucleus remains intact.",
    "New organelles are not created by receptor mutations."
  ]
}
];
