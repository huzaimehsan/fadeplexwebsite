import { PlusIcon } from "./Icons";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold lg:text-xl [&::-webkit-details-marker]:hidden">
            {f.q}
            <PlusIcon className="shrink-0 text-lime transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <p className="max-w-2xl pb-6 text-soft lg:text-lg">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
