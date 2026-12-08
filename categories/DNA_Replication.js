const dnaReplicationQuestions = [
{
  question: "What is the primary purpose of DNA replication?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Easy",
  options: [
    "To produce proteins",
    "To create an identical copy of DNA before cell division",
    "To generate ATP",
    "To repair cell membranes"
  ],
  correct: 1,
  explanations: [
    "Proteins are produced during translation, not replication.",
    "DNA must be copied before a cell divides so each daughter cell receives genetic information.",
    "ATP is primarily produced during cellular respiration.",
    "DNA replication does not repair cell membranes."
  ]
},
{
  question: "Which enzyme unwinds the DNA double helix during replication?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Easy",
  options: [
    "DNA polymerase",
    "Ligase",
    "Helicase",
    "Primase"
  ],
  correct: 2,
  explanations: [
    "DNA polymerase synthesizes new DNA strands.",
    "Ligase joins DNA fragments together.",
    "Helicase separates the two DNA strands by breaking hydrogen bonds.",
    "Primase synthesizes RNA primers."
  ]
},
{
  question: "Which enzyme adds nucleotides to a growing DNA strand?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Easy",
  options: [
    "DNA polymerase",
    "Helicase",
    "Primase",
    "Ligase"
  ],
  correct: 0,
  explanations: [
    "DNA polymerase builds new DNA strands using a template strand.",
    "Helicase unwinds DNA but does not add nucleotides.",
    "Primase makes RNA primers.",
    "Ligase joins fragments of DNA."
  ]
},
{
  question: "What does it mean that DNA replication is semiconservative?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Easy",
  options: [
    "Half of the DNA is discarded during replication.",
    "Each daughter DNA molecule contains one original strand and one new strand.",
    "Only one DNA strand is copied.",
    "DNA replication occurs only in some cells."
  ],
  correct: 1,
  explanations: [
    "No DNA strands are intentionally discarded.",
    "Each new double helix contains one parental strand and one newly synthesized strand.",
    "Both DNA strands ultimately serve as templates.",
    "DNA replication occurs whenever DNA must be copied."
  ]
},
{
  question: "Which nitrogenous base pairs with adenine in DNA?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Easy",
  options: [
    "Cytosine",
    "Guanine",
    "Uracil",
    "Thymine"
  ],
  correct: 3,
  explanations: [
    "Cytosine pairs with guanine.",
    "Guanine pairs with cytosine.",
    "Uracil is found in RNA rather than DNA.",
    "Thymine pairs with adenine in DNA."
  ]
},
{
  question: "Which nitrogenous base pairs with cytosine?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Easy",
  options: [
    "Adenine",
    "Thymine",
    "Guanine",
    "Uracil"
  ],
  correct: 2,
  explanations: [
    "Adenine pairs with thymine.",
    "Thymine pairs with adenine.",
    "Guanine forms complementary base pairs with cytosine.",
    "Uracil is found in RNA."
  ]
},
{
  question: "What role does a template strand play during DNA replication?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Easy",
  options: [
    "Provides instructions for building a complementary strand",
    "Produces ATP",
    "Separates chromosomes",
    "Packages DNA"
  ],
  correct: 0,
  explanations: [
    "The template strand guides the order of nucleotides in the newly synthesized strand.",
    "ATP production is not its role.",
    "Chromosome separation occurs during cell division.",
    "DNA packaging is not the function of a template strand."
  ]
},
{
  question: "What structure forms where DNA is actively being unwound and copied?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Easy",
  options: [
    "Replication fork",
    "Chromosome",
    "Centromere",
    "Ribosome"
  ],
  correct: 0,
  explanations: [
    "The replication fork is the Y-shaped region where replication occurs.",
    "A chromosome contains DNA but is not the specific replication structure.",
    "A centromere helps attach chromosomes during division.",
    "Ribosomes synthesize proteins."
  ]
},
{
  question: "Which molecule serves as the source of information for copying DNA?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Easy",
  options: [
    "Protein",
    "RNA",
    "The parental DNA strand",
    "ATP"
  ],
  correct: 2,
  explanations: [
    "Proteins do not provide the DNA sequence template.",
    "RNA is not the primary template during DNA replication.",
    "Existing parental DNA strands serve as templates.",
    "ATP provides energy but not sequence information."
  ]
},
{
  question: "Why must DNA be replicated before cell division?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Easy",
  options: [
    "To create more ATP",
    "To ensure each daughter cell receives genetic information",
    "To produce mRNA",
    "To increase cell size"
  ],
  correct: 1,
  explanations: [
    "ATP production is not the primary purpose.",
    "Replication ensures both daughter cells receive a complete copy of DNA.",
    "mRNA production occurs during transcription.",
    "Cell size is not the purpose of DNA replication."
  ]
},
{
  question: "What is the function of primase?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "Unwinds DNA",
    "Synthesizes RNA primers",
    "Joins DNA fragments",
    "Proofreads DNA"
  ],
  correct: 1,
  explanations: [
    "Helicase unwinds DNA.",
    "Primase creates short RNA primers needed to begin DNA synthesis.",
    "Ligase joins DNA fragments.",
    "Proofreading is primarily performed by DNA polymerase."
  ]
},
{
  question: "Why are RNA primers necessary during replication?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "DNA polymerase cannot begin synthesis on its own",
    "They produce ATP",
    "They unwind DNA",
    "They separate chromosomes"
  ],
  correct: 0,
  explanations: [
    "DNA polymerase requires an existing strand to extend.",
    "RNA primers do not produce ATP.",
    "Helicase unwinds DNA.",
    "Chromosome separation occurs later during cell division."
  ]
},
{
  question: "What is the primary function of DNA ligase?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "Add nucleotides",
    "Separate DNA strands",
    "Join DNA fragments together",
    "Produce RNA primers"
  ],
  correct: 2,
  explanations: [
    "DNA polymerase adds nucleotides.",
    "Helicase separates strands.",
    "Ligase seals gaps between DNA fragments.",
    "Primase produces primers."
  ]
},
{
  question: "What are Okazaki fragments?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "Short segments of DNA synthesized on the lagging strand",
    "Proteins that unwind DNA",
    "RNA molecules that leave the nucleus",
    "Regions of damaged DNA"
  ],
  correct: 0,
  explanations: [
    "Okazaki fragments are short DNA pieces later joined by ligase.",
    "Helicase is the enzyme that unwinds DNA.",
    "These are not RNA molecules.",
    "They are normal products of replication."
  ]
},
{
  question: "Which strand is synthesized continuously during DNA replication?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "Lagging strand",
    "Leading strand",
    "Template strand",
    "Parental strand"
  ],
  correct: 1,
  explanations: [
    "The lagging strand is synthesized in fragments.",
    "The leading strand is synthesized continuously toward the replication fork.",
    "Template strand is a broader term.",
    "Parental strands serve as templates."
  ]
},
{
  question: "Why is the lagging strand synthesized in fragments?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "DNA polymerase can only synthesize DNA in the 5' to 3' direction",
    "Helicase is too slow",
    "Ligase blocks replication",
    "The lagging strand lacks nucleotides"
  ],
  correct: 0,
  explanations: [
    "The directionality of DNA polymerase creates discontinuous synthesis.",
    "Helicase speed is not the reason.",
    "Ligase helps replication rather than blocking it.",
    "Nucleotides are available on both strands."
  ]
},
{
  question: "In which direction does DNA polymerase synthesize new DNA?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "3' to 5'",
    "5' to 3'",
    "Both directions equally",
    "Random directions"
  ],
  correct: 1,
  explanations: [
    "DNA polymerase cannot synthesize in this direction.",
    "DNA synthesis proceeds only in the 5' to 3' direction.",
    "Only one direction is possible.",
    "DNA synthesis is not random."
  ]
},
{
  question: "What is the relationship between Okazaki fragments and DNA ligase?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "Ligase unwinds them",
    "Ligase joins them together",
    "Ligase creates them",
    "Ligase destroys them"
  ],
  correct: 1,
  explanations: [
    "Helicase unwinds DNA.",
    "Ligase forms phosphodiester bonds linking fragments together.",
    "DNA polymerase generates the fragments.",
    "The fragments are not destroyed."
  ]
},
{
  question: "Why do eukaryotic chromosomes contain multiple origins of replication?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "To speed up replication of large chromosomes",
    "To reduce DNA accuracy",
    "To prevent DNA polymerase activity",
    "To eliminate RNA primers"
  ],
  correct: 0,
  explanations: [
    "Multiple origins allow replication to occur simultaneously in many regions.",
    "Cells strive to maintain DNA accuracy.",
    "DNA polymerase is required for replication.",
    "RNA primers are still needed."
  ]
},
{
  question: "What is the benefit of proofreading by DNA polymerase?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "It increases mutation rates",
    "It removes all DNA",
    "It reduces replication errors",
    "It creates Okazaki fragments"
  ],
  correct: 2,
  explanations: [
    "Proofreading reduces rather than increases mutations.",
    "DNA is not removed.",
    "Proofreading helps maintain high replication accuracy.",
    "Okazaki fragments are produced by lagging-strand synthesis."
  ]
},
{
  question: "A scientist inhibits helicase in a cell. What is the most likely outcome?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Hard",
  options: [
    "DNA strands will fail to separate",
    "RNA primers will not form",
    "Okazaki fragments will not join",
    "Proteins will not be translated"
  ],
  correct: 0,
  explanations: [
    "Helicase separates DNA strands by breaking hydrogen bonds.",
    "Primase synthesizes RNA primers.",
    "DNA ligase joins Okazaki fragments.",
    "Translation is not the direct role of helicase."
  ]
},
{
  question: "A mutation eliminates DNA ligase activity. Which replication product would accumulate?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Hard",
  options: [
    "Unconnected Okazaki fragments",
    "Extra RNA primers",
    "Additional chromosomes",
    "Ribosomes"
  ],
  correct: 0,
  explanations: [
    "Without ligase, DNA fragments on the lagging strand cannot be sealed together.",
    "Primase is responsible for primer production.",
    "Chromosome number would not directly increase.",
    "Ribosomes are unrelated to ligase activity."
  ]
},
{
  question: "A cell's DNA polymerase loses its proofreading ability but can still synthesize DNA. What is the most likely result?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Hard",
  options: [
    "Replication will become more accurate",
    "Mutation rates will increase",
    "DNA strands will not separate",
    "Replication will stop immediately"
  ],
  correct: 1,
  explanations: [
    "Proofreading improves accuracy rather than reducing it.",
    "Errors are more likely to remain in the DNA sequence.",
    "Helicase separates DNA strands.",
    "Replication may continue, though less accurately."
  ]
},
{
  question: "A researcher observes short DNA fragments being produced repeatedly near a replication fork. Which strand is being observed?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Hard",
  options: [
    "Leading strand",
    "Lagging strand",
    "Template strand only",
    "Coding strand"
  ],
  correct: 1,
  explanations: [
    "The leading strand is synthesized continuously.",
    "The lagging strand is synthesized as Okazaki fragments.",
    "Both parental strands serve as templates.",
    "Coding strand terminology is associated with transcription."
  ]
},
{
  question: "A newly replicated DNA molecule contains one parental strand and one newly synthesized strand. Which concept does this observation support?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Hard",
  options: [
    "Conservative replication",
    "Dispersive replication",
    "Semiconservative replication",
    "Translation"
  ],
  correct: 2,
  explanations: [
    "Conservative replication would keep both parental strands together.",
    "Dispersive replication predicts mixed segments throughout each strand.",
    "Semiconservative replication produces one old strand and one new strand in each daughter molecule.",
    "Translation is protein synthesis and unrelated to DNA copying."
  ]
},
{
  question: "If a DNA template strand contains the sequence ATCG, what sequence will be synthesized on the new strand?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "TAGC",
    "AUCG",
    "GCTA",
    "TCGA"
  ],
  correct: 0,
  explanations: [
    "A pairs with T and C pairs with G, producing TAGC.",
    "Uracil is found in RNA rather than DNA.",
    "This sequence does not follow complementary base-pairing rules.",
    "This sequence is not fully complementary."
  ]
},
{
  question: "A DNA molecule contains 30% adenine. Approximately what percentage of the molecule is thymine?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "20%",
    "30%",
    "40%",
    "70%"
  ],
  correct: 1,
  explanations: [
    "Adenine pairs with thymine in equal proportions.",
    "If adenine is 30%, thymine is also 30%.",
    "This exceeds the complementary proportion.",
    "Adenine and thymine together equal 60%, not 70%."
  ]
},
{
  question: "A DNA molecule contains 20% cytosine. Approximately what percentage is guanine?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "10%",
    "20%",
    "30%",
    "40%"
  ],
  correct: 1,
  explanations: [
    "Guanine pairs with cytosine in equal proportions.",
    "If cytosine is 20%, guanine is also 20%.",
    "This exceeds the complementary proportion.",
    "This exceeds the complementary proportion."
  ]
},
{
  question: "Which event occurs first during DNA replication?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "DNA polymerase adds nucleotides",
    "DNA ligase joins fragments",
    "Helicase unwinds DNA",
    "Proofreading occurs"
  ],
  correct: 2,
  explanations: [
    "Polymerase acts after strands are separated.",
    "Ligase functions later in replication.",
    "Helicase must first separate the DNA strands.",
    "Proofreading occurs during synthesis."
  ]
},
{
  question: "What would happen if primase were unable to synthesize RNA primers?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Hard",
  options: [
    "DNA polymerase could not begin DNA synthesis",
    "DNA strands would not separate",
    "Okazaki fragments would join normally",
    "Chromosomes would immediately separate"
  ],
  correct: 0,
  explanations: [
    "DNA polymerase requires a primer before synthesis can begin.",
    "Helicase separates DNA strands.",
    "Fragments cannot form normally without replication initiation.",
    "Chromosome separation occurs later in cell division."
  ]
},
{
  question: "Which statement best explains why complementary base pairing is important during replication?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "It helps maintain genetic accuracy",
    "It produces ATP",
    "It separates chromosomes",
    "It creates RNA"
  ],
  correct: 0,
  explanations: [
    "Complementary pairing helps copy DNA accurately.",
    "ATP production is unrelated.",
    "Chromosome separation occurs during cell division.",
    "Replication copies DNA rather than creating RNA."
  ]
},
{
  question: "A mutation prevents DNA polymerase from adding nucleotides. What is the most direct consequence?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Hard",
  options: [
    "New DNA strands cannot be synthesized",
    "DNA cannot unwind",
    "RNA primers cannot form",
    "Hydrogen bonds cannot break"
  ],
  correct: 0,
  explanations: [
    "DNA polymerase is required to build new DNA strands.",
    "Helicase unwinds DNA.",
    "Primase synthesizes primers.",
    "Helicase breaks hydrogen bonds."
  ]
},
{
  question: "A double-stranded DNA molecule contains 22% adenine. Approximately what percentage of the molecule is thymine?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "22%",
    "28%",
    "44%",
    "56%"
  ],
  correct: 0,
  explanations: [
    "Adenine pairs with thymine, so they occur in equal proportions.",
    "This value does not match adenine's proportion.",
    "22% + 22% = 44%, but thymine alone is 22%.",
    "This exceeds the combined AT content."
  ]
},
{
  question: "A DNA molecule contains 35% guanine. Approximately what percentage of the molecule is cytosine?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "15%",
    "35%",
    "50%",
    "65%"
  ],
  correct: 1,
  explanations: [
    "Cytosine must equal guanine.",
    "Guanine pairs with cytosine, so both occur at 35%.",
    "This exceeds the complementary proportion.",
    "This exceeds the complementary proportion."
  ]
},
{
  question: "A double-stranded DNA molecule contains 30% adenine. What percentage of the molecule is guanine?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Hard",
  options: [
    "20%",
    "30%",
    "40%",
    "60%"
  ],
  correct: 0,
  explanations: [
    "If adenine is 30%, thymine is also 30%, leaving 40% for guanine and cytosine combined. Therefore guanine is 20%.",
    "This would leave too much total DNA.",
    "This exceeds the remaining available bases.",
    "This exceeds 100%."
  ]
},
{
  question: "A DNA molecule contains 18% cytosine. Approximately what percentage of the molecule is adenine?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Hard",
  options: [
    "18%",
    "32%",
    "41%",
    "64%"
  ],
  correct: 1,
  explanations: [
    "Cytosine equals guanine, not adenine.",
    "If cytosine is 18%, guanine is 18%, leaving 64% for adenine and thymine combined. Adenine is therefore 32%.",
    "This would make the total exceed 100%.",
    "This is the combined percentage of adenine and thymine."
  ]
},
{
  question: "In a double-stranded DNA molecule, thymine makes up 24% of the bases. Approximately what percentage of the bases are cytosine?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Hard",
  options: [
    "24%",
    "26%",
    "48%",
    "52%"
  ],
  correct: 1,
  explanations: [
    "Cytosine does not necessarily equal thymine.",
    "If thymine is 24%, adenine is also 24%, leaving 52% for guanine and cytosine combined. Cytosine is therefore 26%.",
    "This is the combined GC content.",
    "This exceeds the available GC content."
  ]
},
{
  question: "A DNA sample contains 40% guanine. What percentage of the molecule is composed of adenine and thymine combined?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Hard",
  options: [
    "10%",
    "20%",
    "40%",
    "80%"
  ],
  correct: 1,
  explanations: [
    "This is too small.",
    "If guanine is 40%, cytosine is also 40%, leaving 20% for adenine and thymine combined.",
    "This is the percentage of guanine alone.",
    "This exceeds the available bases."
  ]
},
{
  question: "Which strand requires multiple RNA primers during replication?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Hard",
  options: [
    "Leading strand",
    "Lagging strand",
    "Template strand",
    "Coding strand"
  ],
  correct: 1,
  explanations: [
    "The leading strand generally requires only one primer.",
    "Each Okazaki fragment requires its own primer.",
    "Template strand is not the specific answer.",
    "Coding strand terminology is associated with transcription."
  ]
},
{
  question: "Which feature of DNA allows one strand to serve as a template for another?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "Complementary base pairing",
    "ATP production",
    "Chromosome condensation",
    "Membrane transport"
  ],
  correct: 0,
  explanations: [
    "Complementary base pairing enables accurate copying.",
    "ATP production is unrelated.",
    "Condensation occurs during chromosome packaging.",
    "Membrane transport is unrelated."
  ]
},
{
  question: "A student observes DNA replication occurring simultaneously at multiple locations along a chromosome. This observation is most consistent with:",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Hard",
  options: [
    "Multiple origins of replication",
    "Protein translation",
    "Chromosome segregation",
    "Cellular respiration"
  ],
  correct: 0,
  explanations: [
    "Large eukaryotic chromosomes often have many replication origins.",
    "Translation occurs on ribosomes.",
    "Segregation occurs during cell division.",
    "Respiration is unrelated."
  ]
},
{
  question: "What would most likely happen if DNA replication introduced too many errors?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Hard",
  options: [
    "Mutation rates would increase",
    "ATP production would stop",
    "Chromosomes would disappear",
    "Ribosomes would stop functioning"
  ],
  correct: 0,
  explanations: [
    "Replication errors that remain become mutations.",
    "ATP production is not directly affected.",
    "Chromosomes would still exist.",
    "Ribosomes are not the primary consequence."
  ]
},
{
  question: "During replication, which enzyme is most directly responsible for maintaining high accuracy of DNA copying?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "DNA polymerase",
    "Helicase",
    "Primase",
    "Ligase"
  ],
  correct: 0,
  explanations: [
    "DNA polymerase can proofread newly synthesized DNA.",
    "Helicase separates strands.",
    "Primase synthesizes RNA primers.",
    "Ligase joins DNA fragments."
  ]
},
{
  question: "A DNA molecule is replicated. How many DNA molecules are present after replication is complete?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Medium",
  options: [
    "One",
    "Two",
    "Three",
    "Four"
  ],
  correct: 1,
  explanations: [
    "Replication copies the original molecule.",
    "One DNA molecule produces two daughter DNA molecules.",
    "Three molecules are not produced from a single replication event.",
    "Four molecules would require an additional round of replication."
  ]
},
{
  question: "Which outcome provides the strongest evidence that DNA replication was successful?",
  category: "DNA Replication",
  exam: "Exam 2",
  difficulty: "Hard",
  options: [
    "Two DNA molecules containing the same genetic information are produced",
    "ATP concentration increases",
    "Protein synthesis stops",
    "Cell membranes divide"
  ],
  correct: 0,
  explanations: [
    "Replication is successful when DNA information is accurately copied.",
    "ATP levels do not determine replication success.",
    "Protein synthesis normally continues after replication.",
    "Membrane division is part of cytokinesis rather than replication."
  ]
}
];
