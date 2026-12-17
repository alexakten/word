import { fetchDatamuse } from "../../lib/datamuse";
import { isAllowedWord } from "../../lib/content-filter";

type DatamuseSuggestion = { word: string };

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim().slice(0, 60);
  if (!query || query.length < 2) return Response.json([]);

  try {
    const params = new URLSearchParams({ s: query, max: "7" });
    const response = await fetchDatamuse("sug", params, 4000);
    if (!response.ok) throw new Error("Datamuse request failed");

    const results = (await response.json()) as DatamuseSuggestion[];
    return Response.json(
      results.map(({ word }) => word).filter((word) => isAllowedWord(word)),
    );
  } catch {
    return Response.json([], { status: 502 });
  }
}
