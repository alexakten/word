/** Server-side only: Datamuse requires the key as a query parameter. */
export async function fetchDatamuse(
  endpoint: "words" | "sug",
  params: URLSearchParams,
  timeoutMs: number,
): Promise<Response> {
  const url = new URL(`https://api.datamuse.com/${endpoint}`);
  url.search = params.toString();
  const key = process.env.DATAMUSE_API_KEY?.trim();
  if (key) url.searchParams.set("k", key);

  // The key must never be supplied by a caller or sent on a redirect.
  if (!key) url.searchParams.delete("k");

  try {
    return await fetch(url.toString(), {
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch {
    // Don't propagate a fetch error that could contain the authenticated URL.
    throw new Error("Datamuse request failed");
  }
}
