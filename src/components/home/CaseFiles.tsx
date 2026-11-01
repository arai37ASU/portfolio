import Image from "next/image";
import { opspilot, opspilotLinks } from "@content/projects";
import { Claim, Note, Passage } from "@/components/prose/Prose";
import { Section } from "@/components/prose/Section";
import { WallLabel } from "@/components/project/WallLabel";

export function CaseFiles() {
  return (
    <Section id="work" label="Case files" title="Selected work">
      <article className="grid gap-6">
        <h3 className="text-2xl">{opspilot.name}</h3>
        <Passage>
          <WallLabel project={opspilot} />
          <Image
            src="/images/opspilot-simulator.jpg"
            alt="The OpsPilot risk simulator: a ticket's 98% chance of missing its deadline, the reasons, and its risk across the day."
            width={1440}
            height={1320}
            sizes="(min-width: 64rem) 50vw, 100vw"
            className="h-auto w-full border border-rule"
          />
        </Passage>
        <Passage
          notes={
            <>
              <Note>Scored once, after the model and threshold were chosen on validation folds.</Note>
              <Note>95% interval 0.661 to 0.699. A rule using the issue type&apos;s recent breach rate reached 0.313.</Note>
              <Note>So these figures show the method recovers simulated patterns. They say nothing about a real desk.</Note>
            </>
          }
        >
          <p>
            OpsPilot predicts, the moment a service ticket is created, whether it will miss its deadline, so a lead can
            step in early. On <Claim>11,747 held-out tickets</Claim> it reached an{" "}
            <Claim>average precision of 0.680</Claim>, against 0.157 for no information.{" "}
            <Claim>The tickets are synthetic.</Claim>
          </p>
        </Passage>
        <Passage
          notes={<Note numbered={false}>From the model card&apos;s own results and out-of-scope list.</Note>}
        >
          <p>
            <strong className="font-medium">Where it stops working.</strong> At its threshold the model flagged 1,189
            tickets. 848 of them breached, and it missed 995 others that did. It&apos;s a prompt to look at a ticket, and
            it shouldn&apos;t be used to judge a team or an agent.
          </p>
          <p className="t-data flex flex-wrap gap-x-5 gap-y-1">
            <a href={opspilotLinks.code}>Code</a>
            <a href={opspilotLinks.modelCard}>Model card</a>
          </p>
        </Passage>
      </article>

      <article className="grid gap-3 border-t border-rule pt-6">
        <h3 className="text-2xl">QuantStream Intelligence</h3>
        <Passage>
          <p>Market-data anomaly detection, using Spark and Kafka on a live feed. Planned, and not started yet.</p>
        </Passage>
      </article>
    </Section>
  );
}
