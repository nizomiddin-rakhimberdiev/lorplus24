import type { QA } from "@/content/types";
import { Accordion } from "@/components/ui/Accordion";
import { Rich } from "@/components/ToConfirm";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqLd } from "@/lib/seo/schema-org";
import { SectionHeader } from "./SectionHeader";

export function Faq({ title, items, id = "faq", bare = false }: { title: string; items: QA[]; id?: string; bare?: boolean }) {
  const ld = faqLd(items);
  const body = (
    <>
      <SectionHeader id={`${id}-title`} title={title} />
      <Accordion items={items.map((x) => ({ q: x.q, a: <Rich text={x.a} /> }))} />
      {ld ? <JsonLd data={ld} /> : null}
    </>
  );
  if (bare) return <div aria-labelledby={`${id}-title`}>{body}</div>;
  return (
    <section className="section" aria-labelledby={`${id}-title`}>
      <div className="container-x max-w-4xl">{body}</div>
    </section>
  );
}
