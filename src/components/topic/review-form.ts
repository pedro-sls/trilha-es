import { REVIEW_FORM_TOPIC_FIELD, REVIEW_FORM_URL } from "../site";

/** Address of the review form with the topic already filled in. */
export function reviewFormUrl(disciplineName: string, topicTitle: string): string {
  const url = new URL(REVIEW_FORM_URL);
  url.searchParams.set("usp", "pp_url");
  url.searchParams.set(REVIEW_FORM_TOPIC_FIELD, `${disciplineName}: ${topicTitle}`);
  return url.href;
}
