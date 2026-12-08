import { clsx, type ClassValue } from "clsx";
import type { KeyboardEvent } from "react";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function handleTabListKeyDown<T>(
  e: KeyboardEvent<HTMLElement>,
  items: readonly T[],
  activeIndex: number,
  onSelect: (item: T) => void,
) {
  let nextIndex: number | null = null;
  if (e.key === "ArrowRight") {
    nextIndex = (activeIndex + 1) % items.length;
  } else if (e.key === "ArrowLeft") {
    nextIndex = (activeIndex - 1 + items.length) % items.length;
  } else if (e.key === "Home") {
    nextIndex = 0;
  } else if (e.key === "End") {
    nextIndex = items.length - 1;
  }
  if (nextIndex === null) return;

  e.preventDefault();
  onSelect(items[nextIndex]);

  const tablist = e.currentTarget.closest('[role="tablist"]');
  const tabs = tablist?.querySelectorAll<HTMLElement>('[role="tab"]');
  tabs?.[nextIndex]?.focus();
}
