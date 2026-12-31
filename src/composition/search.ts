import { createSearch, type Search, type SearchDocument } from "@/application/search";

let pending: Promise<Search> | undefined;

/** Downloads the index once; a failed attempt can be retried. */
export function loadSearch(): Promise<Search> {
  pending ??= fetchSearch().catch((error: unknown) => {
    pending = undefined;
    throw error;
  });
  return pending;
}

async function fetchSearch(): Promise<Search> {
  const response = await fetch("/search-index.json");
  if (!response.ok) {
    throw new Error(`Search index request failed with status ${response.status}`);
  }
  return createSearch((await response.json()) as SearchDocument[]);
}
