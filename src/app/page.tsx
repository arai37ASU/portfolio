import { Beyond } from "@/components/home/Beyond";
import { CaseFiles } from "@/components/home/CaseFiles";
import { Close } from "@/components/home/Close";
import { Community } from "@/components/home/Community";
import { Cover } from "@/components/home/Cover";
import { Statement } from "@/components/home/Statement";
import { WorkingRecord } from "@/components/home/WorkingRecord";

export default function HomePage() {
  return (
    <>
      <Cover />
      <Statement />
      <CaseFiles />
      <WorkingRecord />
      <Community />
      <Beyond />
      <Close />
    </>
  );
}
