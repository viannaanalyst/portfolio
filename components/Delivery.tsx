import { delivery } from "@/content/data";
import { DashboardDemo } from "./demos/DashboardDemo";
import { EditorDemo } from "./demos/EditorDemo";
import { IaDemo } from "./demos/IaDemo";
import { RpaDemo } from "./demos/RpaDemo";
import { ServicesDemo } from "./demos/ServicesDemo";
import { SectionHeading } from "./SectionHeading";

const C = delivery.cards;

function Bento({ cls, title, text, children }: { cls: string; title: string; text: string; children: React.ReactNode }) {
  return (
    <div className={`bc ${cls} rv`.trim()}>
      <div className="inner">
        <h3>{title}</h3>
        <p className="ds">{text}</p>
        {children}
      </div>
    </div>
  );
}

export function Delivery() {
  return (
    <section className="sec" id="entrego">
      <SectionHeading kicker={delivery.kicker} title={delivery.title} text={delivery.text} />
      <div className="bento">
        <Bento cls="w7 r1" {...C.editor}>
          <EditorDemo />
        </Bento>
        <Bento cls="w5 r1" {...C.services}>
          <ServicesDemo />
        </Bento>
        <Bento cls="" {...C.dashboard}>
          <DashboardDemo />
        </Bento>
        <Bento cls="" {...C.rpa}>
          <RpaDemo />
        </Bento>
        <Bento cls="" {...C.ia}>
          <IaDemo />
        </Bento>
      </div>
    </section>
  );
}
