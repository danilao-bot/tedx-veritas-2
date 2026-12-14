export interface Speaker {
  name: string;
  role: string;
  topic: string;
  image?: string;
  // Backward compatibility fields for any subpage
  id?: string;
  category?: string;
  talkTitle?: string;
  bioSnippet?: string;
  isRevealed?: boolean;
  featuredOnHome?: boolean;
  avatarPlaceholder?: string;
}

export const SPEAKERS: Speaker[] = [
  {
    name: "Speaker Name TBA",
    role: "Specialist & Visionary",
    topic: "The Gap Between Vision and Reality",
    talkTitle: "The Gap Between Vision and Reality",
    image: "",
    id: "sp-1",
    category: "Technology",
  },
  {
    name: "Speaker Name TBA",
    role: "Innovator & Researcher",
    topic: "Hidden Patterns in Modern Systems",
    talkTitle: "Hidden Patterns in Modern Systems",
    image: "",
    id: "sp-2",
    category: "Governance",
  },
  {
    name: "Speaker Name TBA",
    role: "Creative Director",
    topic: "The Unseen Spaces in Storytelling",
    talkTitle: "The Unseen Spaces in Storytelling",
    image: "",
    id: "sp-3",
    category: "Creative Arts",
  },
  {
    name: "Speaker Name TBA",
    role: "Social Impact Leader",
    topic: "Bridging the Divide in Grassroots Action",
    talkTitle: "Bridging the Divide in Grassroots Action",
    image: "",
    id: "sp-4",
    category: "Social Impact",
  },
  {
    name: "Speaker Name TBA",
    role: "Educator & Philosopher",
    topic: "What Lies Beyond What We See",
    talkTitle: "What Lies Beyond What We See",
    image: "",
    id: "sp-5",
    category: "Philosophy",
  },
];

export const SPEAKERS_DATA = SPEAKERS;
