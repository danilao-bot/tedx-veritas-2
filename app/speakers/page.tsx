import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { SPEAKERS_DATA } from "@/data/speakers";

export default function SpeakersPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FBFBFA] pt-28 pb-20">
      <Container>
        <div className="space-y-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/50 hover:text-white"
          >
            ← Back to Home
          </Link>

          <div className="space-y-4 border-b border-white/10 pb-6">
            <Label color="red">SPEAKERS ROSTER</Label>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight">
              Voices in the Gap.
            </h1>
            <div className="text-xs sm:text-sm font-mono tracking-widest uppercase text-white/50">
              Lineup announced [DATE TBA]
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SPEAKERS_DATA.map((speaker, index) => (
              <div key={speaker.id} className="space-y-4">
                <ImageSlot aspectRatio="4/5" caption={`SPEAKER 0${index + 1} · TBA`} />
                <div className="space-y-1">
                  <div className="font-display font-bold text-xl text-white">
                    [Speaker Name TBA]
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#E62B1E]">
                    [{speaker.category}]
                  </div>
                  <div className="text-xs text-white/50">
                    [Role & Organisation TBA]
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
