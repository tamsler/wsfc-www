import type { ReactNode } from "react";

export type Detail = {
  term: string;
  body: ReactNode;
};

type DetailListProps = {
  items: Detail[];
};

export default function DetailList({ items }: DetailListProps) {
  return (
    <dl className="panel divide-y divide-outline-variant">
      {items.map(({ term, body }) => (
        <div key={term} className="py-4 grid gap-1 sm:grid-cols-[1fr_2fr] sm:gap-6">
          <dt className="font-bold">{term}</dt>
          <dd className="leading-relaxed">{body}</dd>
        </div>
      ))}
    </dl>
  );
}
