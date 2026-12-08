const cellularRespirationQuestions = [
{
  question: "What is the primary purpose of cellular respiration?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "To produce glucose",
    "To capture energy from food in ATP",
    "To build proteins",
    "To synthesize DNA"
  ],
  correct: 1,
  explanations: [
    "Cellular respiration consumes glucose rather than producing it.",
    "Cellular respiration transfers energy stored in food molecules into ATP.",
    "Protein synthesis is a separate cellular process.",
    "DNA synthesis serves a different cellular function."
  ]
},
{
  question: "Which molecule serves as the immediate energy currency of the cell?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "DNA",
    "ATP",
    "Glucose",
    "RNA"
  ],
  correct: 1,
  explanations: [
    "DNA stores genetic information rather than serving as the cell's energy currency.",
    "ATP is the primary molecule used to power cellular work.",
    "Glucose stores energy but is not the immediate energy currency.",
    "RNA functions primarily in gene expression."
  ]
},
{
  question: "Which process is the first stage of cellular respiration?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "Citric acid cycle",
    "Electron transport chain",
    "Fermentation",
    "Glycolysis"
  ],
  correct: 3,
  explanations: [
    "The citric acid cycle occurs after glycolysis.",
    "The electron transport chain is the final stage of aerobic respiration.",
    "Fermentation is an alternative pathway that follows glycolysis under certain conditions.",
    "Glycolysis is the first stage of cellular respiration."
  ]
},
{
  question: "Where does glycolysis occur in eukaryotic cells?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "Mitochondrial matrix",
    "Cytoplasm",
    "Nucleus",
    "Golgi apparatus"
  ],
  correct: 1,
  explanations: [
    "The mitochondrial matrix is where the citric acid cycle occurs.",
    "Glycolysis occurs in the cytoplasm.",
    "The nucleus stores genetic information.",
    "The Golgi apparatus modifies and sorts cellular products."
  ]
},
{
  question: "What molecule is broken down during glycolysis?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "ATP",
    "Protein",
    "Glucose",
    "DNA"
  ],
  correct: 2,
  explanations: [
    "ATP is consumed and produced during glycolysis but is not the starting fuel molecule.",
    "Proteins are not the primary substrate of glycolysis.",
    "Glycolysis begins with the breakdown of glucose.",
    "DNA is not used as a fuel source during glycolysis."
  ]
},
{
  question: "How many pyruvate molecules are produced from one glucose molecule during glycolysis?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "1",
    "2",
    "4",
    "6"
  ],
  correct: 1,
  explanations: [
    "A glucose molecule is split into two products.",
    "One glucose molecule yields two pyruvate molecules.",
    "Four pyruvate molecules are not produced from a single glucose.",
    "Six pyruvate molecules greatly exceeds the actual output."
  ]
},
{
  question: "What is the net ATP gain from glycolysis per glucose molecule?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "1 ATP",
    "2 ATP",
    "4 ATP",
    "36 ATP"
  ],
  correct: 1,
  explanations: [
    "The net ATP gain is greater than one ATP.",
    "Glycolysis produces a net gain of 2 ATP per glucose.",
    "Four ATP are produced, but two ATP are invested earlier in the pathway.",
    "This value is far greater than the ATP produced by glycolysis alone."
  ]
},
{
  question: "Does glycolysis require oxygen directly?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "Yes",
    "No",
    "Only in plants",
    "Only in animals"
  ],
  correct: 1,
  explanations: [
    "Oxygen is not directly required for glycolysis.",
    "Glycolysis can occur in both the presence and absence of oxygen.",
    "Plants and many other organisms perform glycolysis.",
    "Animals are not unique in carrying out glycolysis."
  ]
},
{
  question: "Which electron carrier is produced during glycolysis?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "ATP",
    "Carbon dioxide",
    "NADH",
    "Oxygen"
  ],
  correct: 2,
  explanations: [
    "ATP stores energy but is not an electron carrier.",
    "Carbon dioxide is not produced during glycolysis.",
    "NADH carries high-energy electrons to later stages of cellular respiration.",
    "Oxygen is not produced by glycolysis."
  ]
},
{
  question: "A scientist removes all mitochondria from a eukaryotic cell. Which process could still occur?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "Citric acid cycle",
    "Electron transport chain",
    "Glycolysis",
    "Chemiosmosis in mitochondria"
  ],
  correct: 2,
  explanations: [
    "The citric acid cycle occurs in the mitochondrial matrix.",
    "The electron transport chain requires mitochondrial membranes in eukaryotes.",
    "Glycolysis occurs in the cytoplasm and can continue without mitochondria.",
    "Mitochondrial chemiosmosis requires mitochondria to be present."
  ]
},
{
  question: "Why are two ATP molecules consumed during the early stages of glycolysis?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "To activate glucose for subsequent reactions",
    "To produce oxygen",
    "To regenerate NAD+",
    "To form carbon dioxide"
  ],
  correct: 0,
  explanations: [
    "ATP investment destabilizes glucose and prepares it for breakdown.",
    "Oxygen is not produced during glycolysis.",
    "NAD+ regeneration occurs later under specific conditions.",
    "Carbon dioxide is not produced during glycolysis."
  ]
},
{
  question: "How many NADH molecules are produced from one glucose molecule during glycolysis?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "1",
    "2",
    "4",
    "6"
  ],
  correct: 1,
  explanations: [
    "Glycolysis produces more than one NADH per glucose.",
    "Two NADH molecules are produced during glycolysis.",
    "Four NADH exceeds the actual yield.",
    "Six NADH is not produced during glycolysis."
  ]
},
{
  question: "A cell is temporarily deprived of oxygen. Which process can continue producing ATP immediately?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "Electron transport chain",
    "Chemiosmosis",
    "Glycolysis",
    "Citric acid cycle"
  ],
  correct: 2,
  explanations: [
    "The electron transport chain requires oxygen as the final electron acceptor.",
    "Chemiosmosis depends on the electron transport chain.",
    "Glycolysis can proceed with or without oxygen.",
    "The citric acid cycle depends indirectly on oxygen availability."
  ]
},
{
  question: "What is the primary function of fermentation?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "Generate large quantities of ATP",
    "Produce oxygen",
    "Regenerate NAD+",
    "Break down DNA"
  ],
  correct: 2,
  explanations: [
    "Fermentation produces very little ATP.",
    "Fermentation does not generate oxygen.",
    "Fermentation regenerates NAD+ so glycolysis can continue.",
    "DNA is not involved in fermentation."
  ]
},
{
  question: "Which form of fermentation commonly occurs in human muscle cells during intense exercise?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "Alcohol fermentation",
    "Lactic acid fermentation",
    "Acetic acid fermentation",
    "Methane fermentation"
  ],
  correct: 1,
  explanations: [
    "Alcohol fermentation is commonly associated with yeast.",
    "Human muscle cells perform lactic acid fermentation when oxygen is limited.",
    "Acetic acid fermentation is not typical of muscle cells.",
    "Methane fermentation is not performed by human cells."
  ]
},
{
  question: "Which organism commonly uses alcohol fermentation when oxygen is absent?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "Yeast",
    "Humans",
    "Oak trees",
    "Earthworms"
  ],
  correct: 0,
  explanations: [
    "Yeast commonly performs alcohol fermentation.",
    "Humans primarily perform lactic acid fermentation.",
    "Plants generally rely on aerobic respiration.",
    "Earthworms do not commonly perform alcohol fermentation."
  ]
},
{
  question: "What would most likely happen if a cell ran out of available NAD+?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "Glycolysis would eventually stop",
    "ATP production would increase",
    "Oxygen production would begin",
    "DNA replication would immediately stop"
  ],
  correct: 0,
  explanations: [
    "NAD+ is required to accept electrons during glycolysis.",
    "ATP production would decrease, not increase.",
    "Cells do not begin producing oxygen under these conditions.",
    "The immediate problem would be disruption of glycolysis."
  ]
},
{
  question: "Which statement best explains why fermentation is beneficial when oxygen is unavailable?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "It provides more ATP than aerobic respiration",
    "It regenerates NAD+ needed for glycolysis",
    "It produces oxygen for the cell",
    "It activates the citric acid cycle"
  ],
  correct: 1,
  explanations: [
    "Aerobic respiration produces much more ATP.",
    "Fermentation allows glycolysis to continue by restoring NAD+.",
    "Fermentation does not produce oxygen.",
    "The citric acid cycle does not depend on fermentation activation."
  ]
},
{
  question: "A mutation prevents cells from converting NADH back into NAD+ during fermentation. Which outcome is most likely?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "Glycolysis will eventually stop",
    "ATP production will increase dramatically",
    "Oxygen production will rise",
    "The electron transport chain will accelerate"
  ],
  correct: 0,
  explanations: [
    "Without NAD+, glycolysis cannot continue indefinitely.",
    "ATP production would decline rather than increase.",
    "Fermentation does not produce oxygen.",
    "The mutation affects fermentation, not ETC acceleration."
  ]
},
{
  question: "An athlete is sprinting at maximum intensity and oxygen delivery cannot meet demand. What most directly allows ATP production to continue?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "Activation of the citric acid cycle",
    "Regeneration of NAD+ through lactic acid fermentation",
    "Increased oxygen consumption",
    "Activation of ATP synthase"
  ],
  correct: 1,
  explanations: [
    "The citric acid cycle becomes limited when oxygen is unavailable.",
    "Lactic acid fermentation restores NAD+ so glycolysis can continue making ATP.",
    "Oxygen delivery is already insufficient in this scenario.",
    "ATP synthase requires a functioning electron transport chain."
  ]
},
{
  question: "What is the immediate fate of pyruvate under aerobic conditions in eukaryotic cells?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "It enters the nucleus",
    "It is converted to acetyl-CoA",
    "It becomes glucose",
    "It directly enters the electron transport chain"
  ],
  correct: 1,
  explanations: [
    "Pyruvate is transported into the mitochondrion rather than the nucleus.",
    "Pyruvate is converted into acetyl-CoA before entering the citric acid cycle.",
    "Pyruvate is typically broken down further rather than immediately converted back into glucose.",
    "Electrons, not pyruvate, enter the electron transport chain."
  ]
},
{
  question: "In which part of the mitochondrion does pyruvate oxidation occur?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "Outer membrane",
    "Inner membrane",
    "Matrix",
    "Intermembrane space"
  ],
  correct: 2,
  explanations: [
    "Pyruvate oxidation does not occur in the outer membrane.",
    "The inner membrane houses the electron transport chain.",
    "Pyruvate oxidation occurs within the mitochondrial matrix.",
    "The intermembrane space primarily functions in proton accumulation."
  ]
},
{
  question: "What molecule enters the citric acid cycle directly?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "Glucose",
    "Pyruvate",
    "Acetyl-CoA",
    "ATP"
  ],
  correct: 2,
  explanations: [
    "Glucose is broken down during glycolysis before reaching the cycle.",
    "Pyruvate must first be converted into acetyl-CoA.",
    "Acetyl-CoA is the molecule that enters the citric acid cycle.",
    "ATP is an energy carrier rather than a cycle input."
  ]
},
{
  question: "Which molecule is released during pyruvate oxidation?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "Oxygen",
    "Carbon dioxide",
    "Water",
    "Glucose"
  ],
  correct: 1,
  explanations: [
    "Oxygen is consumed later in respiration.",
    "Pyruvate oxidation releases carbon dioxide.",
    "Water is primarily produced near the end of aerobic respiration.",
    "Glucose is not produced during pyruvate oxidation."
  ]
},
{
  question: "Which electron carrier is produced during pyruvate oxidation?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "NADH",
    "ATP",
    "FADH₂",
    "Oxygen"
  ],
  correct: 0,
  explanations: [
    "NADH is produced as electrons are removed from pyruvate derivatives.",
    "ATP is not the primary product of pyruvate oxidation.",
    "FADH₂ is produced later in the citric acid cycle.",
    "Oxygen is neither produced nor carried as an electron carrier."
  ]
},
{
  question: "What is the primary function of the citric acid cycle?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "Produce glucose",
    "Generate electron carriers for the ETC",
    "Create oxygen",
    "Regenerate pyruvate"
  ],
  correct: 1,
  explanations: [
    "The citric acid cycle breaks down carbon-containing molecules rather than producing glucose.",
    "A major role of the cycle is generating NADH and FADH₂ for later ATP production.",
    "Oxygen is not generated by the citric acid cycle.",
    "Pyruvate is not regenerated by the cycle."
  ]
},
{
  question: "Where does the citric acid cycle occur in eukaryotic cells?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "Cytoplasm",
    "Mitochondrial matrix",
    "Golgi apparatus",
    "Nucleus"
  ],
  correct: 1,
  explanations: [
    "Glycolysis occurs in the cytoplasm.",
    "The citric acid cycle occurs within the mitochondrial matrix.",
    "The Golgi apparatus sorts cellular products.",
    "The nucleus stores genetic information."
  ]
},
{
  question: "Which of the following is produced by the citric acid cycle?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "NADH",
    "Glucose",
    "DNA",
    "Oxygen"
  ],
  correct: 0,
  explanations: [
    "The citric acid cycle produces NADH that carries electrons to the ETC.",
    "Glucose is not produced by the cycle.",
    "DNA synthesis is unrelated to the citric acid cycle.",
    "Oxygen is consumed later in respiration rather than produced."
  ]
},
{
  question: "Why is carbon dioxide produced during the citric acid cycle?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "Carbon atoms are removed from organic molecules",
    "ATP breaks apart carbon dioxide",
    "Oxygen is transformed into carbon dioxide",
    "Water is converted into carbon dioxide"
  ],
  correct: 0,
  explanations: [
    "Carbon dioxide forms as carbon atoms are removed from acetyl-CoA derivatives.",
    "ATP does not create carbon dioxide.",
    "Oxygen acts as an electron acceptor rather than transforming directly into carbon dioxide.",
    "Water is not the source of the carbon released."
  ]
},
{
  question: "A scientist labels all carbon atoms in a glucose molecule with a radioactive marker. During aerobic respiration, where will many of those labeled carbon atoms eventually be found?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "In oxygen molecules",
    "In ATP phosphate groups",
    "In carbon dioxide released during respiration",
    "In the proton gradient"
  ],
  correct: 2,
  explanations: [
    "Carbon atoms do not become oxygen molecules.",
    "ATP phosphate groups originate from phosphate, not glucose carbon.",
    "Carbon from glucose is ultimately released as carbon dioxide during pyruvate oxidation and the citric acid cycle.",
    "The proton gradient involves hydrogen ions, not carbon atoms."
  ]
},
{
  question: "Which stage of cellular respiration produces the greatest amount of ATP?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "Glycolysis",
    "Fermentation",
    "Citric acid cycle",
    "Electron transport chain"
  ],
  correct: 3,
  explanations: [
    "Glycolysis produces only a small amount of ATP.",
    "Fermentation does not generate significant additional ATP.",
    "The citric acid cycle produces relatively little ATP directly.",
    "Most ATP is generated during oxidative phosphorylation involving the electron transport chain."
  ]
},
{
  question: "Where is the electron transport chain located in eukaryotic cells?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "Cytoplasm",
    "Outer mitochondrial membrane",
    "Inner mitochondrial membrane",
    "Nucleus"
  ],
  correct: 2,
  explanations: [
    "The cytoplasm is the site of glycolysis.",
    "The ETC is not embedded in the outer membrane.",
    "The electron transport chain is located in the inner mitochondrial membrane.",
    "The nucleus is not involved in cellular respiration."
  ]
},
{
  question: "What is the primary role of NADH in cellular respiration?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "Carry electrons to the electron transport chain",
    "Transport oxygen through the bloodstream",
    "Directly produce glucose",
    "Act as ATP synthase"
  ],
  correct: 0,
  explanations: [
    "NADH delivers high-energy electrons to the electron transport chain.",
    "Hemoglobin transports oxygen, not NADH.",
    "NADH does not synthesize glucose.",
    "ATP synthase is a membrane protein, not an electron carrier."
  ]
},
{
  question: "What is the primary role of FADH₂ during cellular respiration?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "Transport carbon dioxide",
    "Donate electrons to the electron transport chain",
    "Convert glucose to pyruvate",
    "Generate oxygen"
  ],
  correct: 1,
  explanations: [
    "FADH₂ does not transport carbon dioxide.",
    "FADH₂ carries electrons to the electron transport chain.",
    "Glycolysis converts glucose to pyruvate.",
    "Cellular respiration consumes oxygen rather than producing it."
  ]
},
{
  question: "What is the final electron acceptor in aerobic cellular respiration?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Easy",
  options: [
    "ATP",
    "NADH",
    "Carbon dioxide",
    "Oxygen"
  ],
  correct: 3,
  explanations: [
    "ATP stores energy but does not accept electrons at the end of the ETC.",
    "NADH donates electrons rather than accepting them.",
    "Carbon dioxide is a waste product.",
    "Oxygen accepts electrons at the end of the electron transport chain."
  ]
},
{
  question: "What is produced when oxygen accepts electrons and hydrogen ions at the end of the electron transport chain?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "Carbon dioxide",
    "Water",
    "Glucose",
    "Pyruvate"
  ],
  correct: 1,
  explanations: [
    "Carbon dioxide is produced earlier in respiration.",
    "Oxygen combines with electrons and hydrogen ions to form water.",
    "Glucose is not produced during respiration.",
    "Pyruvate is generated during glycolysis."
  ]
},
{
  question: "What is the immediate result of electron movement through the electron transport chain?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "Carbon dioxide is pumped across the membrane",
    "Protons are pumped across the inner mitochondrial membrane",
    "Glucose is synthesized",
    "Oxygen is produced"
  ],
  correct: 1,
  explanations: [
    "Carbon dioxide is not pumped across the membrane by the ETC.",
    "Electron transfer provides energy to pump protons across the membrane.",
    "Glucose synthesis is unrelated to the ETC.",
    "Oxygen is consumed rather than produced."
  ]
},
{
  question: "What is chemiosmosis?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "The breakdown of glucose",
    "The movement of protons through ATP synthase",
    "The synthesis of carbon dioxide",
    "The conversion of pyruvate into acetyl-CoA"
  ],
  correct: 1,
  explanations: [
    "Glucose breakdown occurs during glycolysis.",
    "Chemiosmosis involves protons flowing through ATP synthase to generate ATP.",
    "Carbon dioxide production occurs during pyruvate oxidation and the citric acid cycle.",
    "Pyruvate oxidation is a separate process."
  ]
},
{
  question: "What directly powers ATP synthase?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "Glucose molecules",
    "Carbon dioxide",
    "A proton gradient",
    "DNA replication"
  ],
  correct: 2,
  explanations: [
    "Glucose provides the original energy source but does not directly power ATP synthase.",
    "Carbon dioxide is a waste product.",
    "ATP synthase is powered by the flow of protons down their electrochemical gradient.",
    "DNA replication is unrelated."
  ]
},
{
  question: "A toxin prevents protons from moving through ATP synthase. Which outcome is most likely?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "ATP production decreases dramatically",
    "Glycolysis stops immediately",
    "Pyruvate production increases indefinitely",
    "Carbon dioxide is no longer produced"
  ],
  correct: 0,
  explanations: [
    "Without proton flow through ATP synthase, most ATP cannot be generated.",
    "Glycolysis can still occur independently.",
    "Pyruvate production is not indefinitely increased by this toxin.",
    "Carbon dioxide can still be produced during earlier stages of respiration."
  ]
},
{
  question: "A toxin prevents oxygen from accepting electrons at the end of the electron transport chain. What will happen first?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "NADH will begin to accumulate",
    "Glucose will be produced",
    "The citric acid cycle will speed up",
    "ATP synthase activity will increase"
  ],
  correct: 0,
  explanations: [
    "Without oxygen accepting electrons, NADH cannot unload its electrons and begins to accumulate.",
    "Glucose is not produced by cellular respiration.",
    "The citric acid cycle will eventually slow because electron carriers cannot be regenerated.",
    "ATP synthase activity decreases rather than increases."
  ]
},
{
  question: "Why is oxygen considered essential for aerobic respiration?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "It directly powers ATP synthase",
    "It serves as the final electron acceptor",
    "It splits glucose molecules",
    "It produces NADH"
  ],
  correct: 1,
  explanations: [
    "ATP synthase is powered by a proton gradient.",
    "Oxygen is required because it accepts electrons at the end of the ETC.",
    "Glycolysis splits glucose.",
    "NADH is produced earlier in respiration."
  ]
},
{
  question: "A cell suddenly runs out of oxygen. Which process stops most directly as a result?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "Glycolysis",
    "Electron transport chain",
    "Fermentation",
    "Pyruvate oxidation"
  ],
  correct: 1,
  explanations: [
    "Glycolysis can continue temporarily.",
    "The ETC requires oxygen as the final electron acceptor.",
    "Fermentation often increases when oxygen becomes unavailable.",
    "Pyruvate oxidation is affected indirectly rather than immediately."
  ]
},
{
  question: "What happens to the proton gradient if the electron transport chain stops functioning?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "It becomes steeper",
    "It remains unchanged indefinitely",
    "It gradually dissipates",
    "It converts into ATP directly"
  ],
  correct: 2,
  explanations: [
    "No new protons are being pumped.",
    "The gradient cannot persist indefinitely without maintenance.",
    "Without proton pumping, the gradient gradually disappears.",
    "The gradient itself does not become ATP."
  ]
},
{
  question: "A mutation prevents NADH from delivering electrons to the electron transport chain. Which outcome is most likely?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "ATP production decreases substantially",
    "Glucose production increases",
    "Carbon dioxide production stops immediately",
    "Fermentation becomes impossible"
  ],
  correct: 0,
  explanations: [
    "The ETC relies heavily on electrons supplied by NADH.",
    "Respiration does not promote glucose synthesis.",
    "Carbon dioxide production may continue temporarily in earlier pathways.",
    "Fermentation can still occur."
  ]
},
{
  question: "Which stage of cellular respiration directly creates the proton gradient used by ATP synthase?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "Glycolysis",
    "Citric acid cycle",
    "Electron transport chain",
    "Fermentation"
  ],
  correct: 2,
  explanations: [
    "Glycolysis does not pump protons across a membrane.",
    "The citric acid cycle produces electron carriers but not the gradient itself.",
    "The ETC uses electron energy to pump protons across the membrane.",
    "Fermentation does not establish a proton gradient."
  ]
},
{
  question: "Which statement best explains why the electron transport chain produces large amounts of ATP?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "It directly transfers phosphate groups to ATP",
    "It stores glucose inside mitochondria",
    "It generates a proton gradient that powers ATP synthase",
    "It converts ATP into NADH"
  ],
  correct: 2,
  explanations: [
    "Direct substrate-level phosphorylation is not the primary ATP source here.",
    "Glucose storage is unrelated.",
    "The ETC establishes the proton gradient that drives ATP synthase.",
    "ATP is not converted into NADH."
  ]
},
{
  question: "Researchers observe that oxygen consumption continues, but ATP production has nearly stopped. Which structure is most likely defective?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "ATP synthase",
    "Glucose",
    "Pyruvate",
    "The nucleus"
  ],
  correct: 0,
  explanations: [
    "If ATP synthase is nonfunctional, oxygen consumption may continue while ATP production collapses.",
    "Glucose is not a cellular structure.",
    "Pyruvate is a molecule rather than the likely target in this scenario.",
    "The nucleus is not directly responsible for ATP production."
  ]
},
{
  question: "A chemical allows protons to cross the inner mitochondrial membrane without passing through ATP synthase. What would happen?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "ATP production would decrease",
    "ATP production would increase",
    "Glycolysis would immediately stop",
    "Carbon dioxide production would cease"
  ],
  correct: 0,
  explanations: [
    "Bypassing ATP synthase eliminates the mechanism used to harvest energy from the proton gradient.",
    "ATP production would not increase.",
    "Glycolysis can still function.",
    "Carbon dioxide production is not directly affected."
  ]
},
{
  question: "Which event provides the strongest evidence that aerobic respiration has shifted toward fermentation?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "An increase in lactic acid production",
    "An increase in oxygen consumption",
    "An increase in ATP synthase activity",
    "An increase in proton pumping"
  ],
  correct: 0,
  explanations: [
    "Lactic acid accumulation indicates that fermentation is occurring.",
    "Oxygen consumption is characteristic of aerobic respiration.",
    "ATP synthase activity is associated with oxidative phosphorylation.",
    "Proton pumping occurs in the electron transport chain."
  ]
},
{
  question: "A mutation prevents pyruvate from entering the mitochondrion. Which process would continue normally?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "Citric acid cycle",
    "Electron transport chain",
    "Glycolysis",
    "Pyruvate oxidation"
  ],
  correct: 2,
  explanations: [
    "The citric acid cycle requires mitochondrial pyruvate processing.",
    "The ETC would eventually be deprived of electron carriers.",
    "Glycolysis occurs in the cytoplasm and can continue independently.",
    "Pyruvate oxidation requires pyruvate to reach the mitochondrion."
  ]
},
{
  question: "A researcher measures a sudden decrease in NAD+ and a simultaneous increase in NADH. Which cellular process would be expected to slow first?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "Glycolysis",
    "DNA replication",
    "Protein synthesis",
    "Cell division"
  ],
  correct: 0,
  explanations: [
    "Glycolysis requires NAD+ as an electron acceptor.",
    "DNA replication is not immediately limited by NAD+ availability.",
    "Protein synthesis does not directly depend on NAD+ regeneration.",
    "Cell division would be affected indirectly rather than first."
  ]
},
{
  question: "A cell can perform glycolysis and the citric acid cycle but cannot operate its electron transport chain. Which molecules would most likely accumulate?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "ATP and oxygen",
    "NADH and FADH₂",
    "Carbon dioxide and water",
    "Glucose and oxygen"
  ],
  correct: 1,
  explanations: [
    "ATP production would decrease dramatically.",
    "Electron carriers would accumulate because they cannot unload their electrons into the ETC.",
    "Water production would decrease.",
    "Glucose and oxygen are not expected to accumulate for this reason."
  ]
},
{
  question: "A poison blocks ATP synthase but leaves the electron transport chain functional. Which outcome is most likely?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "ATP production decreases dramatically",
    "Glycolysis immediately stops",
    "Glucose production increases",
    "Carbon dioxide production doubles"
  ],
  correct: 0,
  explanations: [
    "ATP synthase is responsible for producing most ATP during aerobic respiration.",
    "Glycolysis can continue independently.",
    "Cellular respiration does not stimulate glucose production.",
    "Carbon dioxide production would not necessarily double."
  ]
},
{
  question: "A scientist discovers a mutant organism whose mitochondria cannot establish a proton gradient. Which process is most directly affected?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "ATP synthesis by chemiosmosis",
    "DNA replication",
    "Protein synthesis",
    "Glycolysis"
  ],
  correct: 0,
  explanations: [
    "A proton gradient is required to power ATP synthase.",
    "DNA replication does not depend directly on the proton gradient.",
    "Protein synthesis is indirectly affected by ATP shortages.",
    "Glycolysis occurs independently in the cytoplasm."
  ]
},
{
  question: "A student claims that carbon atoms from glucose are converted directly into ATP molecules. Which statement best corrects this misconception?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "Most carbon atoms from glucose are released as carbon dioxide",
    "Carbon atoms become oxygen",
    "Carbon atoms become phosphate groups",
    "Carbon atoms become proton gradients"
  ],
  correct: 0,
  explanations: [
    "Carbon from glucose is eventually released as carbon dioxide during respiration.",
    "Carbon atoms do not become oxygen atoms.",
    "Carbon atoms do not become phosphate groups.",
    "Proton gradients involve hydrogen ions, not glucose carbon."
  ]
},
{
  question: "Two populations of cells are supplied equal amounts of glucose. One population has oxygen available, and the other does not. Which population will generally produce more ATP per glucose molecule?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Medium",
  options: [
    "The population without oxygen",
    "The population with oxygen",
    "Both populations produce the same amount",
    "ATP production cannot be predicted"
  ],
  correct: 1,
  explanations: [
    "Cells lacking oxygen rely heavily on glycolysis and fermentation.",
    "Aerobic respiration generates far more ATP than fermentation alone.",
    "ATP yields differ greatly.",
    "ATP production can be predicted based on oxygen availability."
  ]
},
{
  question: "An experimental drug prevents the conversion of pyruvate into acetyl-CoA. Which stage of cellular respiration is affected most directly?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "Citric acid cycle",
    "Glycolysis",
    "Fermentation",
    "DNA replication"
  ],
  correct: 0,
  explanations: [
    "Acetyl-CoA is required for entry into the citric acid cycle.",
    "Glycolysis occurs before pyruvate oxidation.",
    "Fermentation does not require acetyl-CoA.",
    "DNA replication is unrelated."
  ]
},
{
  question: "A researcher traces oxygen atoms entering a cell during aerobic respiration. Where are those oxygen atoms most likely found at the end of the process?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "Glucose",
    "Pyruvate",
    "Water",
    "ATP"
  ],
  correct: 2,
  explanations: [
    "Glucose is being broken down rather than synthesized.",
    "Pyruvate is produced much earlier in respiration.",
    "Oxygen serves as the final electron acceptor and contributes to water formation.",
    "ATP does not contain oxygen atoms derived specifically from inhaled oxygen."
  ]
},
{
  question: "A cell produces normal amounts of pyruvate, acetyl-CoA, and NADH, yet ATP production remains extremely low. Which explanation is most consistent with these observations?",
  category: "Cellular Respiration",
  exam: "Exam 4",
  difficulty: "Hard",
  options: [
    "A malfunctioning ATP synthase",
    "A nonfunctional glycolysis pathway",
    "An inability to break down glucose",
    "A defect in pyruvate formation"
  ],
  correct: 0,
  explanations: [
    "Upstream pathways appear functional, suggesting a defect in oxidative phosphorylation.",
    "Glycolysis is clearly functioning because pyruvate is produced.",
    "Glucose is obviously being broken down if pyruvate and NADH are being generated.",
    "Pyruvate formation is occurring normally."
  ]
}
];
