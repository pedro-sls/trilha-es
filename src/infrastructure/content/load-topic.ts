import type { z } from "zod";
import { exerciseItem } from "@/domain/progress";
import type { TopicId } from "@/domain/topic";
import { ContentError } from "./content-error";
import {
  displayPath,
  parseDocument,
  readText,
  validate,
  type ContentFile,
} from "./documents";
import { assertStorable, FRONTMATTER, type TopicEntry } from "./topic-index";
import { parseMarkdown } from "./markdown";
import { exercisesSchema } from "./schemas";
import { splitSections, type Sections } from "./sections";

/** A validated topic whose texts have not been rendered yet. */
export interface TopicSource extends TopicEntry {
  readonly file: string;
  readonly exercisesFile: string;
  readonly sections: Sections;
  readonly exercises: z.output<typeof exercisesSchema>;
}

/** Reads and validates everything the index left out. */
export async function loadTopic(entry: TopicEntry): Promise<TopicSource> {
  const textFile = { root: entry.folder.root, path: `${entry.folder.path}/topic.md` };
  const file = displayPath(textFile);
  const source = await readText(textFile);
  const body = parseMarkdown(source.replace(FRONTMATTER, ""));

  return {
    ...entry,
    file,
    sections: splitSections(file, body),
    ...(await loadExercises(entry.folder, entry.summary.id)),
  };
}

async function loadExercises(folder: ContentFile, topic: TopicId) {
  const file = { root: folder.root, path: `${folder.path}/exercises.yaml` };
  const data = parseDocument(file, await readText(file));
  const exercises = validate(file, exercisesSchema, data);
  const { quiz, code, practice } = exercises;

  const seen = new Set<string>();
  for (const [group, items] of Object.entries({ quiz, code, practice })) {
    items.forEach(({ id }, index) => {
      if (seen.has(id)) {
        const field = `${group}[${index}].id`;
        throw new ContentError(displayPath(file), field, `"${id}" repetido`);
      }
      seen.add(id);
      assertStorable(displayPath(file), exerciseItem(topic, id));
    });
  }
  return { exercisesFile: displayPath(file), exercises };
}
