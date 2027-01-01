import type { InlineHtml as Html } from "@/domain/topic";

/**
 * Short text the content layer already rendered and sanitized. Long code breaks
 * anywhere, so that it never widens the page.
 */
export function InlineHtml({ html }: { html: Html }) {
  return <span className="wrap-anywhere" dangerouslySetInnerHTML={{ __html: html }} />;
}
