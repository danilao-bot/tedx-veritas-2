export interface SponsorSlot {
  id: string;
  name: string;
  tier: "headline" | "partner" | "supporter";
  status: "open" | "confirmed";
  description: string;
}

export const SPONSORS_DATA: SponsorSlot[] = [
  {
    id: "sp-01",
    name: "Headline Partner",
    tier: "headline",
    status: "open",
    description: "Lead corporate partner powering the main stage, talk distribution, and global reach.",
  },
  {
    id: "sp-02",
    name: "Innovation & Tech Sponsor",
    tier: "partner",
    status: "open",
    description: "Supporting digital infrastructure, student hackathon pitches, and technology showcases.",
  },
  {
    id: "sp-03",
    name: "Academic & Research Sponsor",
    tier: "partner",
    status: "open",
    description: "Underwriting student ticket subsidies and academic journal documentation of the talks.",
  },
  {
    id: "sp-04",
    name: "Creative & Media Partner",
    tier: "partner",
    status: "open",
    description: "Broadcasting, media capture, storytelling, and high-fidelity video production.",
  },
  {
    id: "sp-05",
    name: "Hospitality & Networking Partner",
    tier: "supporter",
    status: "open",
    description: "Providing refreshment breaks, speaker hospitality, and delegate networking lounges.",
  },
  {
    id: "sp-06",
    name: "Community & Accessibility Partner",
    tier: "supporter",
    status: "open",
    description: "Ensuring sign language interpretation, accessibility facilities, and community inclusion.",
  },
];

export const SPONSORSHIP_CONTACT = {
  email: "tedx@veritas.edu.ng",
  phone: "+234 903 553 1494",
  deckUrl: "#",
};
