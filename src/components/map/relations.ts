import type { Curriculum, Discipline } from "@/domain/curriculum";

export type Relation = "selected" | "required" | "unlocked" | "unrelated";

export function relationTo(selected: Discipline, other: Discipline): Relation {
  if (other.code === selected.code) return "selected";
  if (selected.prerequisites.includes(other.code)) return "required";
  if (other.prerequisites.includes(selected.code)) return "unlocked";
  return "unrelated";
}

function listNames(disciplines: readonly Discipline[]): string {
  return new Intl.ListFormat("pt-BR").format(disciplines.map((item) => item.name));
}

export function describeRelations(
  curriculum: Curriculum,
  selected: Discipline,
): string {
  const required = curriculum.prerequisitesOf(selected);
  const unlocked = curriculum.unlockedBy(selected);
  const requiredText = required.length
    ? `exige ${listNames(required)}`
    : "não tem pré-requisito";
  const unlockedText = unlocked.length
    ? `Libera ${listNames(unlocked)}`
    : "Não é pré-requisito de outra matéria";
  return `${selected.name} ${requiredText}. ${unlockedText}.`;
}
