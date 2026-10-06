import { useEffect, useRef, useState } from "react";
import type { Collection, QueryResult } from "chromadb";
import { env as chromaEmbedEnv } from "chromadb-default-embed";

import { chroma } from "../lib/chroma";
import { queryWithDefaultEmbedding, queryWithGeminiEmbedding, normalizeDistance, buildPosterUrl } from "../lib/embeddings";
import { CHROMA_COLLECTION_NAME } from "../constants/chroma";
import { MIN_SCORE, RESULT_COUNT } from "../constants/ui";
import type { Movie } from "../types/movie";

chromaEmbedEnv.useBrowserCache = false;
chromaEmbedEnv.allowLocalModels = false;

type Phase = "connecting" | "idle" | "loading" | "done";
export type ErrorKind = "connection" | "search" | null;
export type SearchStatus = "connecting" | "idle" | "loading" | "results" | "empty" | "error";

export function useMovieSearch() {
  const [chromaCollection, setChromaCollection] = useState<Collection | null>(null);
  const [phase, setPhase] = useState<Phase>("connecting");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [errorKind, setErrorKind] = useState<ErrorKind>(null);
  const [lastQuery, setLastQuery] = useState("");
  const [showNearest, setShowNearest] = useState(false);
  const [searchId, setSearchId] = useState(0);
  const requestIdRef = useRef(0);

  async function initChroma() {
    try {
      setPhase("connecting");
      setErrorKind(null);
      setError(null);

      const collection = await chroma.getOrCreateCollection({ name: CHROMA_COLLECTION_NAME });

      if (await collection.count() === 0) {
        setError("The movies collection is empty. Run node gemini.js in data-loader, then refresh this page.");
        setErrorKind("connection");
        return;
      }

      setChromaCollection(collection);
      setPhase("idle");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not connect to Chroma.");
      setErrorKind("connection");
    }
  }

  async function search(queryText: string) {
    if (!chromaCollection) return;

    const requestId = ++requestIdRef.current;
    let response: QueryResult;

    setLastQuery(queryText);
    setShowNearest(false);
    setPhase("loading");
    setErrorKind(null);
    setError(null);

    try {
      switch (chromaCollection.name) {
        case CHROMA_COLLECTION_NAME:
          response = await queryWithGeminiEmbedding(chromaCollection, queryText, RESULT_COUNT);
          break;
        default:
          response = await queryWithDefaultEmbedding(chromaCollection, queryText, RESULT_COUNT);
          break;
      }

      if (requestId !== requestIdRef.current) return;

      const distances = (response.distances[0] ?? []).map(normalizeDistance);

      const results = (response.ids[0] ?? []).map((id, counter) => {
        const metadata = response.metadatas[0]?.[counter];
        const tags = metadata?.tags;

        return {
          id,
          imageUrl: buildPosterUrl(id),
          distance: distances[counter] ?? null,
          title: String(metadata?.title ?? ""),
          synopsis: String(metadata?.synopsis ?? ""),
          tags: typeof tags === "string" ? tags.split(", ") : Array.isArray(tags) ? tags.map(String) : [],
        };
      });

      setMovies(results);
      setPhase("done");
      setSearchId(id => id + 1);
    } catch (cause) {
      if (requestId !== requestIdRef.current) return;

      setError(cause instanceof Error ? cause.message : "The movie search failed.");
      setErrorKind("search");
      setPhase("done");
    }
  }

  async function retry() {
    if (errorKind === "connection") {
      await initChroma();
      return;
    }

    if (errorKind === "search" && lastQuery) {
      await search(lastQuery);
    }
  }

  useEffect(() => {
    void initChroma();
  }, []);

  const matches = movies.filter(movie => (movie.distance ?? 0) >= MIN_SCORE);
  const hasNearest = movies.length > 0 && matches.length === 0;
  const visibleMovies = showNearest ? movies : matches;

  const status: SearchStatus =
    errorKind !== null
      ? "error"
      : phase === "connecting"
        ? "connecting"
        : phase === "loading"
          ? "loading"
          : phase === "idle"
            ? "idle"
            : visibleMovies.length > 0
              ? "results"
              : "empty";

  return {
    status,
    movies: visibleMovies,
    hasNearest,
    showNearest,
    revealNearest: () => setShowNearest(true),
    error,
    errorKind,
    search,
    retry,
    searchId,
  };
}
