import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function PageHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <h1 className="text-5xl leading-tight">{title}</h1>
      {children}
    </div>
  );
}

export function MessageState(props: { title: string; text: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-2xl bg-secondary px-6 py-16 text-center">
      <h2 className="text-3xl">{props.title}</h2>
      <p className="mt-3 max-w-md leading-relaxed">{props.text}</p>
      {props.children && <div className="mt-7">{props.children}</div>}
    </div>
  );
}

export function ErrorState({ text, onRetry }: { text: string; onRetry: () => void }) {
  return (
    <div role="alert">
      <MessageState title="Something went wrong" text={text}>
        <Button onClick={onRetry}>Try again</Button>
      </MessageState>
    </div>
  );
}

export const CARD_GRID =
  "grid grid-cols-1 gap-6 min-[26rem]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

export function GridSkeleton({ label }: { label: string }) {
  return (
    <div role="status" aria-label={label} className={CARD_GRID}>
      {[0, 1, 2, 3].map((key) => (
        <Skeleton key={key} className="aspect-3/5 rounded-2xl" />
      ))}
    </div>
  );
}
