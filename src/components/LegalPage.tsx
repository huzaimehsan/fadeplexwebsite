import { PageHead } from "./PageHead";

export type LegalSection = { title: string; body: string[] };

/** Placeholder wording. Replace it with text from Fadeplex's legal adviser before launch. */
export function LegalPage({ cover, alt, title, intro, sections }: { cover: string; alt: string; title: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHead cover={cover} alt={alt} size="short" title={title}><p>{intro}</p></PageHead>
      <div className="wrap pt-10 pb-24 lg:pt-14 lg:pb-40">
        <p role="note" className="max-w-3xl rounded-2xl border border-dashed border-lime p-6 text-lg">
          <strong className="text-lime">Placeholder text.</strong> This page is a sample for layout and review. It is not a legal agreement and has not been checked by a lawyer.
        </p>
        <div className="mt-12 max-w-3xl space-y-10">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-2xl lg:text-3xl">{s.title}</h2>
              {s.body.map((p) => <p key={p} className="mt-3 text-soft lg:text-lg">{p}</p>)}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
