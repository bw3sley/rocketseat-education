import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useMovieSearch } from "./hooks/use-movie-search";
import { searchFormSchema, type SearchFormValues } from "./schemas/search-form";
import { EXAMPLE_QUERY } from "./constants/ui";
import { AppHeader } from "./components/app-header";
import { Hero } from "./components/hero";
import { SearchForm } from "./components/search-form";
import { LoadingState } from "./components/loading-state";
import { MovieList } from "./components/movie-list";
import { EmptyState } from "./components/empty-state";

export function App() {
  const form = useForm<SearchFormValues>({
    resolver: zodResolver(searchFormSchema),
    defaultValues: { queryText: "" },
  });

  const { status, movies, hasNearest, revealNearest, error, errorKind, search, retry, searchId, showNearest } = useMovieSearch();

  const isLoadingOrConnecting = status === "loading" || status === "connecting";

  function useExample() {
    form.setValue("queryText", EXAMPLE_QUERY, { shouldValidate: true, shouldDirty: true });
    form.setFocus("queryText");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex flex-1 flex-col items-center px-5 pt-16 pb-24 text-center">
        <div className="flex w-full max-w-165 flex-col items-center gap-9">
          <Hero />

          <SearchForm
            form={form}
            onSubmit={queryText => void search(queryText)}
            disabled={isLoadingOrConnecting}
            isLoading={status === "loading"}
          />

          {status === "loading" && <LoadingState />}
          {status === "results" && <MovieList key={`${searchId}-${showNearest}`} movies={movies} />}
          {(status === "empty" || status === "error") && (
            <EmptyState
              errorKind={errorKind}
              error={error}
              hasNearest={hasNearest}
              onShowNearest={revealNearest}
              onRetry={() => void retry()}
              onUseExample={useExample}
            />
          )}
        </div>
      </main>
    </div>
  );
}
