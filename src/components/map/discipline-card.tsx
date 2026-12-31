import Link from "next/link";
import { disciplinePath } from "@/application/routes";
import type { Discipline } from "@/domain/curriculum";
import { keepNumeralsTogether } from "../ui/discipline-name";
import type { Relation } from "./relations";

export type CardRelation = Relation | "idle";

interface DisciplineCardProps {
  readonly discipline: Discipline;
  readonly relation: CardRelation;
  readonly topicCount: number;
  readonly studiedCount: number;
  readonly pinned: boolean;
  readonly onPreview: (discipline: Discipline | null) => void;
  readonly onTogglePin: () => void;
}

const STYLES: Record<CardRelation, string> = {
  idle: "border-line bg-surface",
  selected: "border-primary bg-primary text-on-primary",
  required: "border-2 border-ink bg-surface",
  unlocked: "border-2 border-dashed border-primary bg-primary-soft",
  unrelated: "border-line bg-transparent text-ink-muted",
};

/** Sets disciplines with written content apart while nothing is selected. */
const IDLE_WITH_CONTENT = "border-2 border-l-8 border-primary bg-primary-soft";

const TAGS: Partial<Record<CardRelation, string>> = {
  selected: "Selecionada",
  required: "← Exigida",
  unlocked: "Liberada →",
};

function LinksIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="5" cy="12" r="2.500" />
      <circle cx="19" cy="5" r="2.500" />
      <circle cx="19" cy="19" r="2.500" />
      <path d="m7 11 10-5M7 13l10 5" />
    </svg>
  );
}

export function DisciplineCard(props: DisciplineCardProps) {
  const { discipline, relation, topicCount } = props;
  const tag = TAGS[relation];
  const style =
    relation === "idle" && topicCount > 0 ? IDLE_WITH_CONTENT : STYLES[relation];

  return (
    <li
      data-relation={relation}
      className={`grid grid-cols-[1fr_auto] content-start items-center gap-x-3 rounded-lg border p-2.5 md:flex md:flex-col md:items-stretch ${style}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && props.onPreview(discipline)}
      onPointerLeave={() => props.onPreview(null)}
      onFocus={() => props.onPreview(discipline)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) props.onPreview(null);
      }}
    >
      {tag && <span className="col-start-1 text-xs font-bold">{tag}</span>}
      <Link
        href={disciplinePath(discipline.slug)}
        className="col-start-1 text-sm leading-snug font-semibold text-pretty [font-stretch:87.5%] hover:underline"
      >
        {keepNumeralsTogether(discipline.name)}
      </Link>
      {topicCount > 0 && (
        <span className="bg-band text-on-band col-start-1 mt-1.5 self-start justify-self-start rounded px-1.5 py-0.5 text-xs font-bold">
          Tem conteúdo: {props.studiedCount}/{topicCount} estudados
        </span>
      )}
      <span className="col-start-2 row-span-3 row-start-1 flex items-center gap-2 text-xs md:mt-auto md:justify-between md:pt-1">
        <span>{discipline.hours} h</span>
        <button
          type="button"
          aria-pressed={props.pinned}
          aria-label={`Ligações de ${discipline.name}`}
          title="Ver ligações"
          onClick={props.onTogglePin}
          className="aria-pressed:bg-band aria-pressed:text-on-band grid size-7 place-items-center rounded-md border border-transparent hover:border-current pointer-coarse:size-11"
        >
          <LinksIcon />
        </button>
      </span>
    </li>
  );
}
