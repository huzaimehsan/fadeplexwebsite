import type { ReactNode } from "react";
import { Cover } from "./Cover";

type Props = { cover: string; alt: string; title: string; size?: "full" | "tall" | "short"; actions?: ReactNode; children?: ReactNode };

/** Page title and introduction on a video cover. */
export function PageHead({ cover, alt, title, size = "full", actions, children }: Props) {
  return (
    <Cover name={cover} alt={alt} size={size}>
      <h1 className="display max-w-3xl">{title}</h1>
      {children && <div className="lead mt-5 max-w-lg text-white/90">{children}</div>}
      {actions && <div className="mt-8 flex flex-col gap-3 xs:flex-row">{actions}</div>}
    </Cover>
  );
}
