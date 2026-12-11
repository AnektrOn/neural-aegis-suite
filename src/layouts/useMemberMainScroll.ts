import { useEffect } from "react";

/** Scroll the member shell `<main>` to top (mobile dock layout). */
export function scrollMemberMainToTop(): void {
  if (typeof document === "undefined") return;
  const main = document.querySelector<HTMLElement>("main.mobile-main-scroll");
  main?.scrollTo({ top: 0, left: 0 });
}

export function useMemberMainScrollOnChange(deps: readonly unknown[]): void {
  useEffect(() => {
    scrollMemberMainToTop();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- explicit dependency list from caller
  }, deps);
}