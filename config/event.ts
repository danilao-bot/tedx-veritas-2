/**
 * Single source of truth for TEDxVeritasUniversity 2.0 configuration.
 * All event details are strict placeholders.
 */

export interface EventConfig {
  THEME_LINE_1: string;
  THEME_LINE_2: string;
  THEME_WORD: string;
  THEME_TITLE: string;
  TAGLINE: string;
  EDITION: string;
  EVENT_DATE_DISPLAY: string;
  EVENT_DATE: string;
  VENUE: {
    name: string;
    auditorium: string;
    city: string;
    country: string;
  };
  STATS: {
    stat1Value: string;
    stat1Label: string;
    stat2Value: string;
    stat2Label: string;
    stat3Value: string;
    stat3Label: string;
  };
  TICKET_TYPES: {
    id: string;
    name: string;
    price: string;
    badge: string;
    description: string;
  }[];
}

export const EVENT_CONFIG: EventConfig = {
  THEME_LINE_1: "HIDDEN",
  THEME_LINE_2: "GAPS",
  THEME_WORD: "GAPS",
  THEME_TITLE: "HIDDEN GAPS",
  TAGLINE: "...Uncovering What We Overlook. Exploring What We Could Become...",
  EDITION: "2.0",
  EVENT_DATE_DISPLAY: "SATURDAY, 17TH JULY 2027 · NEW LECTURE THEATRE, VERITAS UNIVERSITY, ABUJA",
  EVENT_DATE: "2027-07-17T09:00:00+01:00",
  VENUE: {
    name: "Veritas University",
    auditorium: "New Lecture Theatre",
    city: "Abuja",
    country: "Nigeria",
  },
  STATS: {
    stat1Value: "1,300+",
    stat1Label: "Registered users, last edition",
    stat2Value: "[—]",
    stat2Label: "Curated Talks [TBA]",
    stat3Value: "[—]",
    stat3Label: "Projected Seats [TBA]",
  },
  TICKET_TYPES: [
    {
      id: "student",
      name: "Student Delegate",
      price: "TBA",
      badge: "Veritas Students",
      description: "Full access to talks, workshops, and digital credentials.",
    },
    {
      id: "general",
      name: "General Delegate",
      price: "TBA",
      badge: "Open to All",
      description: "Full event access, networking breaks, and delegate pack.",
    },
    {
      id: "vip",
      name: "VIP Pass",
      price: "TBA",
      badge: "Executive",
      description: "Front-row seating and private speakers lounge access.",
    },
  ],
};
