export interface Pillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  creativeQuestion: string;
  summary: string;
  topics: string[];
}

export const PILLARS_DATA: Pillar[] = [
  {
    id: "opportunity-access",
    number: "01",
    title: "The Gap Between Opportunity & Access",
    subtitle: "When availability is mistaken for accessibility",
    creativeQuestion: "What possibilities remain unrealised because access is mistaken for opportunity?",
    summary:
      "Two people may possess similar abilities but encounter vastly different circumstances. A community may have a problem demanding innovation while lacking visibility or resources to attract solutions. Here we interrogate unequal access, invisible institutional barriers, economic exclusion, and overlooked talent.",
    topics: ["Invisible Barriers", "Digital Divides", "Economic Inclusion", "Underserved Communities"],
  },
  {
    id: "technology-humanity",
    number: "02",
    title: "The Gap Between Technology & Humanity",
    subtitle: "Measuring speed versus human empathy",
    creativeQuestion: "What does innovation accomplish when it runs ahead of ethical and human connection?",
    summary:
      "A society can achieve unprecedented computational and digital scale without ensuring that every individual experiences an enhancement in quality of life. This pillar examines the friction between algorithmic efficiency, artificial intelligence, and the preservation of empathy, community, and human dignity.",
    topics: ["Ethical AI", "Digital Wellness", "Automated Decisions", "Human Dignity"],
  },
  {
    id: "education-possibility",
    number: "03",
    title: "The Gap Between Education & Possibility",
    subtitle: "Beyond the credential to genuine transformation",
    creativeQuestion: "How do our educational institutions evolve from certification factories to engines of imagination?",
    summary:
      "Classrooms often teach the answers of yesterday rather than equipping thinkers to articulate the questions of tomorrow. We explore the space between academic pedagogy, critical thinking, creative fearlessness, and the real challenges awaiting African youth in a globalized landscape.",
    topics: ["Critical Pedagogy", "Youth Agency", "Future of Work", "Creative Risk-Taking"],
  },
  {
    id: "identity-perception",
    number: "04",
    title: "The Gap Between Identity & Perception",
    subtitle: "The space between who we are and how we are labeled",
    creativeQuestion: "What do we fail to understand about people when we assume we already know who they are?",
    summary:
      "People are constantly simplified through stereotypes, cultural expectations, and convenient narratives. There are complex stories that remain untold and lived experiences that challenge conventional societal assumptions. Through storytelling and art, we peel back external perceptions to reveal authentic truth.",
    topics: ["Cultural Representation", "Untold Narratives", "Generational Truths", "Authentic Voice"],
  },
];
