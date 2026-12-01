import type { ReactNode } from "react";
import { blogCallout } from "../blogDesign";

type Props = {
  label: string;
  children: ReactNode;
};

export function ArticleCallout({ label, children }: Props) {
  return (
    <div className={blogCallout}>
      <p className="mb-0 font-mono text-[10px] uppercase tracking-[0.14em] text-[#BC9746]">{label}</p>
      <p className="mb-0 mt-2">{children}</p>
    </div>
  );
}