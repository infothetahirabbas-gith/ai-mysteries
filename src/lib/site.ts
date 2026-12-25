// Single brand config: rename the platform here only.
export const site = {
  name: "AI + Mysteries",
  tagline: "Explore What We Know. Investigate What We Don't.",
  description: "A premium knowledge platform exploring how artificial intelligence works and the greatest unsolved mysteries in science, technology and history, with evidence status labelled on every claim.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ai-mysteries.vercel.app",
  email: "",
};
export type Sub = { slug: string; name: string; desc: string };
export type Hub = { slug: string; name: string; tagline: string; desc: string; subs: Sub[] };
export const hubs: Hub[] = [
 {
  "slug": "artificial-intelligence",
  "name": "Artificial Intelligence",
  "tagline": "How intelligent machines actually work",
  "desc": "Clear, evidence based explainers on how AI systems learn, reason, see, speak and act, and where their real limits are.",
  "subs": [
   {
    "slug": "ai-fundamentals",
    "name": "AI Fundamentals",
    "desc": "The core ideas behind artificial intelligence: data, models, learning and prediction, explained without hype."
   },
   {
    "slug": "machine-learning",
    "name": "Machine Learning",
    "desc": "Systems that improve from examples instead of hand written rules, and how training and testing really work."
   },
   {
    "slug": "deep-learning",
    "name": "Deep Learning",
    "desc": "Many layered neural networks, why depth helps, and what it costs in data and compute."
   },
   {
    "slug": "generative-ai",
    "name": "Generative AI",
    "desc": "Models that create text, images, audio and code by learning patterns in training data."
   },
   {
    "slug": "large-language-models",
    "name": "Large Language Models",
    "desc": "How LLMs predict text token by token, what scale changes, and why fluency is not understanding."
   },
   {
    "slug": "neural-networks",
    "name": "Neural Networks",
    "desc": "Neurons, weights, layers and learning: the building blocks of modern AI."
   },
   {
    "slug": "computer-vision",
    "name": "Computer Vision",
    "desc": "How machines detect, classify and describe what is in images and video."
   },
   {
    "slug": "natural-language-processing",
    "name": "Natural Language Processing",
    "desc": "How computers process human language, from tokenisation to meaning and translation."
   },
   {
    "slug": "reinforcement-learning",
    "name": "Reinforcement Learning",
    "desc": "Learning by trial, error and reward, from games to robotics."
   },
   {
    "slug": "robotics",
    "name": "Robotics",
    "desc": "Machines that sense, decide and move in the physical world."
   },
   {
    "slug": "ai-agents",
    "name": "AI Agents",
    "desc": "Systems that plan steps, use tools and act toward a goal, with real limits on autonomy."
   },
   {
    "slug": "multimodal-ai",
    "name": "Multimodal AI",
    "desc": "Models that combine text, image, audio and video in one system."
   },
   {
    "slug": "ai-automation",
    "name": "AI Automation",
    "desc": "Where AI genuinely automates work, and where human judgement still matters."
   },
   {
    "slug": "ai-ethics",
    "name": "AI Ethics",
    "desc": "Bias, fairness, accountability and the human choices inside AI systems."
   },
   {
    "slug": "ai-safety",
    "name": "AI Safety",
    "desc": "Keeping capable systems reliable, controllable and aligned with human intent."
   }
  ]
 },
 {
  "slug": "ai-research",
  "name": "AI Research",
  "tagline": "Discoveries, papers and open questions",
  "desc": "What researchers are actually finding: breakthroughs, benchmarks, limitations and the experiments behind the headlines.",
  "subs": [
   {
    "slug": "recent-discoveries",
    "name": "Recent Discoveries",
    "desc": "Notable recent findings in AI research, explained with their evidence and limits."
   },
   {
    "slug": "academic-research",
    "name": "Academic Research",
    "desc": "How AI research is done, reviewed and replicated, and how to read it critically."
   },
   {
    "slug": "ai-experiments",
    "name": "AI Experiments",
    "desc": "The experiments that changed what we believe AI systems can and cannot do."
   },
   {
    "slug": "model-capabilities",
    "name": "Model Capabilities",
    "desc": "What current models demonstrably can do, measured rather than marketed."
   },
   {
    "slug": "model-limitations",
    "name": "Model Limitations",
    "desc": "Known failure modes: hallucination, brittleness, bias and shallow reasoning."
   },
   {
    "slug": "ai-benchmarks",
    "name": "AI Benchmarks",
    "desc": "How AI is measured, what benchmarks prove, and how they mislead."
   },
   {
    "slug": "research-papers",
    "name": "Research Papers",
    "desc": "Landmark and recent papers explained in plain language."
   },
   {
    "slug": "ai-breakthroughs",
    "name": "AI Breakthroughs",
    "desc": "The advances that genuinely moved the field, and why they mattered."
   }
  ]
 },
 {
  "slug": "ai-mysteries",
  "name": "AI Mysteries",
  "tagline": "The unanswered questions inside the machine",
  "desc": "Consciousness claims, black boxes, emergence and deception: what is known, what is proposed, and what remains unresolved.",
  "subs": [
   {
    "slug": "ai-consciousness",
    "name": "AI Consciousness",
    "desc": "Is there anything it is like to be an AI? What evidence would even count, and why fluent language is not proof."
   },
   {
    "slug": "ai-emergence",
    "name": "AI Emergence",
    "desc": "Abilities that appear with scale without being explicitly programmed, and how real the effect is."
   },
   {
    "slug": "unexpected-ai-behaviour",
    "name": "Unexpected AI Behaviour",
    "desc": "When systems do things their makers did not predict or intend."
   },
   {
    "slug": "black-box-ai",
    "name": "Black Box AI",
    "desc": "Why deep networks are hard to interpret, and what interpretability research can reveal."
   },
   {
    "slug": "ai-hallucinations",
    "name": "AI Hallucinations",
    "desc": "Why models state falsehoods confidently, and what reduces the risk."
   },
   {
    "slug": "ai-reasoning",
    "name": "AI Reasoning",
    "desc": "Do models reason, or pattern match reasoning? The evidence on both sides."
   },
   {
    "slug": "ai-self-awareness",
    "name": "AI Self-Awareness",
    "desc": "Claims of self awareness in AI, tested against what the systems actually do."
   },
   {
    "slug": "ai-deception",
    "name": "AI Deception",
    "desc": "When models mislead evaluators or users, deliberately or as an artefact of training."
   },
   {
    "slug": "ai-emergent-abilities",
    "name": "AI Emergent Abilities",
    "desc": "Sudden capability jumps with scale: real phenomenon or measurement artefact?"
   },
   {
    "slug": "ai-interpretability",
    "name": "AI Interpretability",
    "desc": "Opening the black box: circuits, features and what we can now see inside models."
   },
   {
    "slug": "unanswered-ai-questions",
    "name": "Unanswered AI Questions",
    "desc": "The open questions researchers themselves say matter most."
   },
   {
    "slug": "ai-failures-and-anomalies",
    "name": "AI Failures and Anomalies",
    "desc": "Documented failures and strange behaviours, and what they teach us."
   }
  ]
 },
 {
  "slug": "science-mysteries",
  "name": "Science Mysteries",
  "tagline": "What science still cannot explain",
  "desc": "Dark matter, consciousness, the origin of life and other open questions, with evidence status labelled on every claim.",
  "subs": [
   {
    "slug": "physics",
    "name": "Physics Mysteries",
    "desc": "Open problems in fundamental physics, from quantum gravity to the arrow of time."
   },
   {
    "slug": "quantum-physics",
    "name": "Quantum Physics",
    "desc": "Superposition, entanglement and measurement: the strangeness is real, the interpretations are contested."
   },
   {
    "slug": "space-and-cosmos",
    "name": "Space and Cosmos",
    "desc": "Dark matter, dark energy, fast radio bursts and the silent universe."
   },
   {
    "slug": "biology",
    "name": "Biology Mysteries",
    "desc": "Unsolved questions in living systems, from ageing to regeneration."
   },
   {
    "slug": "genetics-and-dna",
    "name": "Genetics and DNA",
    "desc": "What genomes still hide: dark DNA, epigenetics and the code beyond genes."
   },
   {
    "slug": "human-brain",
    "name": "The Human Brain",
    "desc": "Memory, dreams, sleep and the 86 billion neuron mystery."
   },
   {
    "slug": "consciousness",
    "name": "Consciousness",
    "desc": "The hard problem: why physical processes feel like something from the inside."
   },
   {
    "slug": "evolution",
    "name": "Evolution",
    "desc": "Open questions in how life diversifies, from cooperation to the Cambrian explosion."
   },
   {
    "slug": "earth-science",
    "name": "Earth Science",
    "desc": "Earthquakes, magnetic reversals and the planet's unexplained behaviour."
   },
   {
    "slug": "ocean-mysteries",
    "name": "Ocean Mysteries",
    "desc": "Deep sea sounds, missing vessels and the least explored place on Earth."
   },
   {
    "slug": "ancient-science",
    "name": "Ancient Science",
    "desc": "Ancient technology and knowledge that still puzzles researchers."
   },
   {
    "slug": "unexplained-phenomena",
    "name": "Unexplained Phenomena",
    "desc": "Ball lightning, strange lights and phenomena without settled explanations."
   }
  ]
 },
 {
  "slug": "technology-mysteries",
  "name": "Technology Mysteries",
  "tagline": "Codes, computers and digital unknowns",
  "desc": "Cryptography, quantum computing, cybersecurity and the anomalies inside our own technology.",
  "subs": [
   {
    "slug": "quantum-computing",
    "name": "Quantum Computing",
    "desc": "Qubits, superposition and what quantum machines can and cannot do."
   },
   {
    "slug": "cybersecurity",
    "name": "Cybersecurity",
    "desc": "How systems are attacked and defended, and the unsolved problems of trust online."
   },
   {
    "slug": "cryptography",
    "name": "Cryptography",
    "desc": "Secret codes from Caesar to modern encryption, and the ciphers never broken."
   },
   {
    "slug": "robotics",
    "name": "Robotics Mysteries",
    "desc": "Uncanny machines, autonomous behaviour and open problems in embodied AI."
   },
   {
    "slug": "advanced-computing",
    "name": "Advanced Computing",
    "desc": "New computing paradigms and their unresolved questions."
   },
   {
    "slug": "digital-anomalies",
    "name": "Digital Anomalies",
    "desc": "Glitches, ghost signals and unexplained behaviour in digital systems."
   },
   {
    "slug": "emerging-technologies",
    "name": "Emerging Technologies",
    "desc": "Technologies on the horizon, assessed with evidence rather than hype."
   }
  ]
 },
 {
  "slug": "future-technology",
  "name": "Future Technology",
  "tagline": "Scenarios, forecasts and honest uncertainty",
  "desc": "AGI, superintelligence and human AI collaboration, labelled clearly as scenarios and forecasts, never as fact.",
  "subs": [
   {
    "slug": "artificial-general-intelligence",
    "name": "Artificial General Intelligence",
    "desc": "What AGI would mean, how close systems are, and why experts disagree."
   },
   {
    "slug": "superintelligence",
    "name": "Superintelligence",
    "desc": "The concept, the arguments, and what is speculation versus analysis."
   },
   {
    "slug": "human-ai-collaboration",
    "name": "Human AI Collaboration",
    "desc": "How people and AI systems work best together, based on evidence."
   },
   {
    "slug": "brain-computer-interfaces",
    "name": "Brain Computer Interfaces",
    "desc": "Reading and writing neural signals: real progress, real limits."
   },
   {
    "slug": "quantum-ai",
    "name": "Quantum AI",
    "desc": "Where quantum computing and AI might meet, and what is still theoretical."
   },
   {
    "slug": "autonomous-systems",
    "name": "Autonomous Systems",
    "desc": "Self driving, self deciding machines and the accountability question."
   },
   {
    "slug": "future-of-robotics",
    "name": "Future of Robotics",
    "desc": "Humanoids, warehouse arms and the road to general purpose robots."
   },
   {
    "slug": "future-of-humanity",
    "name": "Future of Humanity",
    "desc": "Long range scenarios for civilisation with advanced AI, labelled as scenarios."
   }
  ]
 },
 {
  "slug": "investigations",
  "name": "Investigations",
  "tagline": "Evidence first case files",
  "desc": "Structured investigations: central question, confirmed facts, competing explanations, evidence labels and current status.",
  "subs": [
   {
    "slug": "ai-investigations",
    "name": "AI Investigations",
    "desc": "Case files on AI consciousness, reasoning, deception and emergence."
   },
   {
    "slug": "scientific-investigations",
    "name": "Scientific Investigations",
    "desc": "Case files on dark matter, consciousness and unexplained phenomena."
   },
   {
    "slug": "technology-investigations",
    "name": "Technology Investigations",
    "desc": "Case files on codes, signals and digital anomalies."
   },
   {
    "slug": "historical-investigations",
    "name": "Historical Investigations",
    "desc": "Case files on disappearances, artefacts and ancient mysteries."
   },
   {
    "slug": "open-investigations",
    "name": "Open Investigations",
    "desc": "Investigations where the central question remains unresolved."
   },
   {
    "slug": "completed-investigations",
    "name": "Completed Investigations",
    "desc": "Investigations with a settled or largely settled explanation."
   }
  ]
 },
 {
  "slug": "discoveries",
  "name": "Discoveries",
  "tagline": "What was found, and how we know",
  "desc": "AI, scientific and technology discoveries explained with their evidence, not just their headlines.",
  "subs": [
   {
    "slug": "ai-discoveries",
    "name": "AI Discoveries",
    "desc": "Findings that changed what AI systems can do or how we understand them."
   },
   {
    "slug": "scientific-discoveries",
    "name": "Scientific Discoveries",
    "desc": "Discoveries across physics, biology, space and Earth science."
   },
   {
    "slug": "technology-discoveries",
    "name": "Technology Discoveries",
    "desc": "New capabilities and the evidence behind the claims."
   },
   {
    "slug": "research-breakthroughs",
    "name": "Research Breakthroughs",
    "desc": "Breakthroughs assessed: what changed, what did not."
   },
   {
    "slug": "weekly-roundups",
    "name": "Weekly Roundups",
    "desc": "Editorial roundups of the week in AI and science. Planned cadence, labelled honestly."
   }
  ]
 },
 {
  "slug": "explain",
  "name": "Explain",
  "tagline": "Complex ideas, made clear",
  "desc": "Plain language explainers that respect your intelligence: no dumbing down, no hype.",
  "subs": [
   {
    "slug": "ai-explained",
    "name": "AI Explained",
    "desc": "Artificial intelligence explained from first principles."
   },
   {
    "slug": "science-explained",
    "name": "Science Explained",
    "desc": "The science behind the mysteries, explained clearly."
   },
   {
    "slug": "technology-explained",
    "name": "Technology Explained",
    "desc": "How the technology around you actually works."
   },
   {
    "slug": "complex-concepts",
    "name": "Complex Concepts",
    "desc": "Hard ideas broken into understandable parts."
   },
   {
    "slug": "ai-vs-machine-learning",
    "name": "AI vs Machine Learning",
    "desc": "The difference between AI, machine learning and deep learning, once and for all."
   },
   {
    "slug": "how-ai-works",
    "name": "How AI Works",
    "desc": "A complete, honest walkthrough of how modern AI systems work."
   }
  ]
 },
 {
  "slug": "tools",
  "name": "AI Tools",
  "tagline": "Working interactive tools",
  "desc": "Genuinely working tools built on this platform's structured content: explore mysteries, compare theories, decode ciphers and search the archive.",
  "subs": [
   {
    "slug": "ai-research-assistant",
    "name": "AI Research Assistant",
    "desc": "Search this platform's investigations, articles and glossary with structured answers. Local content search, honestly labelled."
   },
   {
    "slug": "mystery-explorer",
    "name": "Mystery Explorer",
    "desc": "Filter every investigation by subject, status and evidence label."
   },
   {
    "slug": "ai-concept-explainer",
    "name": "AI Concept Explainer",
    "desc": "Any AI or science concept at beginner, intermediate or advanced level, from the platform glossary."
   },
   {
    "slug": "research-paper-explainer",
    "name": "Research Paper Explainer",
    "desc": "A structured reading framework for research papers. Automated extraction is planned, pending an AI provider."
   },
   {
    "slug": "scientific-timeline",
    "name": "Scientific Timeline",
    "desc": "Filterable timeline of AI and mystery milestones, each with its own page."
   },
   {
    "slug": "theory-comparison",
    "name": "Theory Comparison",
    "desc": "Compare competing explanations side by side: evidence for, evidence against, status."
   },
   {
    "slug": "evidence-explorer",
    "name": "Evidence Explorer",
    "desc": "Browse investigations by evidence label, from verified to speculation."
   },
   {
    "slug": "cipher-decoder",
    "name": "Cipher Decoder",
    "desc": "Decode Caesar and ROT13 ciphers instantly in your browser."
   },
   {
    "slug": "quiz",
    "name": "Mystery and AI Quiz",
    "desc": "Test what you know, with explanations for every answer."
   }
  ]
 },
 {
  "slug": "research-library",
  "name": "Research Library",
  "tagline": "Papers, studies and the glossary",
  "desc": "The reference layer: how to read research, landmark studies, and a 48 term glossary with evidence aware definitions.",
  "subs": [
   {
    "slug": "academic-papers",
    "name": "Academic Papers",
    "desc": "How academic papers work and which ones shaped AI and science."
   },
   {
    "slug": "research-reports",
    "name": "Research Reports",
    "desc": "Reports and white papers, assessed for evidence quality."
   },
   {
    "slug": "scientific-studies",
    "name": "Scientific Studies",
    "desc": "Studies explained: design, results, limitations."
   },
   {
    "slug": "technical-documents",
    "name": "Technical Documents",
    "desc": "Documentation, specifications and technical references explained."
   },
   {
    "slug": "glossary",
    "name": "Glossary",
    "desc": "48 AI and science terms defined clearly, each with its own page."
   }
  ]
 }
];
export const corePages = [
 {
  "slug": "about",
  "title": "About",
  "desc": "What AI + Mysteries is, who it is for, and how it works."
 },
 {
  "slug": "contact",
  "title": "Contact",
  "desc": "How to reach the editorial team. Form delivery is planned; no fake sending."
 },
 {
  "slug": "editorial-policy",
  "title": "Editorial Policy",
  "desc": "How we choose, write, label and correct content."
 },
 {
  "slug": "research-methodology",
  "title": "Research Methodology",
  "desc": "How investigations are built: sources, evidence labels and review."
 },
 {
  "slug": "fact-checking-policy",
  "title": "Fact Checking Policy",
  "desc": "How claims are checked before publication."
 },
 {
  "slug": "corrections-policy",
  "title": "Corrections Policy",
  "desc": "How errors are reported, assessed and corrected in public."
 },
 {
  "slug": "privacy-policy",
  "title": "Privacy Policy",
  "desc": "What data this site collects and what it does not."
 },
 {
  "slug": "terms-and-conditions",
  "title": "Terms and Conditions",
  "desc": "The terms for using this platform."
 },
 {
  "slug": "cookie-policy",
  "title": "Cookie Policy",
  "desc": "Cookies and local storage used by this site."
 },
 {
  "slug": "accessibility",
  "title": "Accessibility",
  "desc": "Our accessibility aim, current state and how to report barriers."
 },
 {
  "slug": "advertising-policy",
  "title": "Advertising Policy",
  "desc": "How advertising and sponsorship would be labelled, if introduced."
 },
 {
  "slug": "authors",
  "title": "Authors",
  "desc": "The editorial team behind AI + Mysteries. No invented experts or credentials."
 },
 {
  "slug": "contribute",
  "title": "Contribute",
  "desc": "How to contribute research, corrections and ideas."
 },
 {
  "slug": "submit-a-discovery",
  "title": "Submit a Discovery",
  "desc": "Send a discovery for editorial review. Submission delivery is planned."
 },
 {
  "slug": "suggest-a-mystery",
  "title": "Suggest a Mystery",
  "desc": "Suggest an investigation. Submission delivery is planned."
 },
 {
  "slug": "newsletter",
  "title": "Newsletter",
  "desc": "Curiosity Never Ends: the planned newsletter, honestly labelled until a provider is connected."
 },
 {
  "slug": "community-guidelines",
  "title": "Community Guidelines",
  "desc": "How discussion on this platform should work."
 }
];
export const nav = [
  { label: "Home", href: "/" },
  { label: "Artificial Intelligence", href: "/artificial-intelligence/" },
  { label: "AI Mysteries", href: "/ai-mysteries/" },
  { label: "Science Mysteries", href: "/science-mysteries/" },
  { label: "Technology", href: "/technology-mysteries/" },
  { label: "Investigations", href: "/investigations/" },
  { label: "Discoveries", href: "/discoveries/" },
  { label: "Research", href: "/research-library/" },
  { label: "AI Tools", href: "/tools/" },
];
export const evidenceLabels = ["Verified evidence","Strong supporting evidence","Plausible hypothesis","Disputed interpretation","Speculation","Unresolved"] as const;
export const evidenceShort: Record<string,string> = {
  "Verified evidence":"Established","Strong supporting evidence":"Strong","Plausible hypothesis":"Hypothesis",
  "Disputed interpretation":"Disputed","Speculation":"Unverified","Unresolved":"Open question",
};
export const statuses = ["Open investigation","Under research","New evidence available","Partially explained","Scientifically explained","Contested","Archived"] as const;
