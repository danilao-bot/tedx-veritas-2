import Link from "next/link";
import { EVENT_CONFIG } from "@/config/event";
import { Container } from "@/components/ui/Container";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    category: "Event",
    question: "What is TEDxVeritasUniversity and how does it relate to TED?",
    answer:
      "TEDxVeritasUniversity is an independently organized TED event operated under official license from TED. It brings together innovators, thinkers, and educators from Abuja and across Africa to explore ideas worth spreading within an academic atmosphere.",
  },
  {
    category: "Event",
    question: "What is the theme for Edition 2.0?",
    answer:
      "The theme for Edition 2.0 is HIDDEN GAPS: Uncovering What We Overlook. Exploring What We Could Become. The program investigates the unseen divisions and missed connections in opportunity, technology, education, and perception.",
  },
  {
    category: "Tickets",
    question: "How do I register or get a ticket?",
    answer:
      "Registration is managed through our online delegate portal. Select your delegate category (Student, General, or VIP) on the registration page and submit your details. Capacity is limited to ensure meaningful dialogue.",
  },
  {
    category: "Tickets",
    question: "Can I transfer my registration to someone else?",
    answer:
      "Registrations are non-transferable within 48 hours of the event due to security and seating protocols. If you cannot attend, please contact our team in advance.",
  },
  {
    category: "Venue",
    question: "Where is the event taking place?",
    answer:
      `The event will be hosted at ${EVENT_CONFIG.VENUE.name}, ${EVENT_CONFIG.VENUE.auditorium}, located in Bwari Area Council, ${EVENT_CONFIG.VENUE.city}, Nigeria. Detailed transit and parking guidance will be shared with confirmed delegates.`,
  },
  {
    category: "Participation",
    question: "How can I volunteer or partner with TEDxVeritasUniversity?",
    answer:
      "We welcome university students and corporate organizations interested in volunteering or partnership opportunities. Reach out through our contact desk or mark your interest during delegate registration.",
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Top Bar */}
      <header className="h-[72px] border-b border-white/10 flex items-center">
        <Container>
          <div className="flex items-center justify-between">
            <Link href="/" className="font-sans font-bold text-lg tracking-tight">
              <span className="text-[#E62B1E]">TEDx</span>VeritasUniversity
            </Link>
            <Link
              href="/"
              className="font-mono text-xs uppercase tracking-widest text-white/60 hover:text-white transition-colors"
            >
              ← Back to Journey
            </Link>
          </div>
        </Container>
      </header>

      {/* Main Content */}
      <main className="py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/50 mb-4">
              Information Desk
            </p>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-[-0.035em] uppercase leading-[0.9] text-white mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-white/70 text-base leading-relaxed mb-16">
              Essential details regarding TEDxVeritasUniversity 2.0, ticketing, location, and delegate guidelines.
            </p>

            {/* Native details accordion separated by 1px rules */}
            <div className="border-t border-white/10 divide-y divide-white/10">
              {FAQ_ITEMS.map((item, idx) => (
                <details key={idx} className="group py-6">
                  <summary className="cursor-pointer list-none flex items-center justify-between font-display font-bold text-lg sm:text-xl text-white group-open:text-[#E62B1E] transition-colors">
                    <span>{item.question}</span>
                    <span className="font-mono text-xs text-white/40 ml-4 group-open:rotate-45 transition-transform duration-200">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 text-white/70 text-base leading-relaxed pl-0">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>

            <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="font-mono text-xs uppercase tracking-widest text-white/50">
                Still have questions?
              </p>
              <Link
                href="/register"
                className="font-mono text-xs uppercase tracking-widest text-[#E62B1E] hover:underline"
              >
                Proceed to Registration →
              </Link>
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}
