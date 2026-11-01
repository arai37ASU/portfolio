import { AuthorsNote } from "@/components/home/AuthorsNote";
import { CaseFiles } from "@/components/home/CaseFiles";
import { Colophon } from "@/components/home/Colophon";
import { EvidenceIndex } from "@/components/home/EvidenceIndex";
import { Marginalia } from "@/components/home/Marginalia";
import { OpenNotebook } from "@/components/home/OpenNotebook";
import { Opening } from "@/components/home/Opening";
import { WorkingRecord } from "@/components/home/WorkingRecord";

export default function HomePage() {
  return (
    <main id="main" className="mx-auto grid max-w-[90rem] gap-24 px-5 pb-16 pt-12 sm:px-8 lg:gap-36 lg:px-12 lg:pt-20">
      <Opening />
      <AuthorsNote />
      <CaseFiles />
      <WorkingRecord />
      <EvidenceIndex />
      <OpenNotebook />
      <Marginalia />
      <Colophon />
    </main>
  );
}
