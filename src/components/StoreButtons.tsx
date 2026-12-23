import { site } from "@/lib/site";

const stores = [
  { key: "ios", label: "App Store" },
  { key: "android", label: "Google Play" },
] as const;

/** Real links appear as soon as `site.stores` is filled in. */
export function StoreButtons({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <ul className="flex flex-wrap gap-3">
        {stores.map(({ key, label }) => {
          const url = site.stores[key];
          return (
            <li key={key}>
              {url ? (
                <a href={url} className="btn btn-primary min-w-48">Get it on {key === "ios" ? "the " : ""}{label}</a>
              ) : (
                <span className="flex min-h-14 min-w-44 flex-col justify-center rounded-full border border-dashed border-[#8b918b] bg-black/60 px-7 leading-tight">
                  <span className="font-bold">{label}</span>
                  <span className="text-sm text-soft">Link coming soon</span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
