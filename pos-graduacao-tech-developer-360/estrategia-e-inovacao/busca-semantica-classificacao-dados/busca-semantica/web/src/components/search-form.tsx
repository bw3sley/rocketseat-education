import type { KeyboardEvent } from "react";
import { useWatch, type UseFormReturn } from "react-hook-form";
import { ArrowRight } from "lucide-react";

import type { SearchFormValues } from "../schemas/search-form";
import { isAppleDevice } from "../lib/platform";

type SearchFormProps = {
  form: UseFormReturn<SearchFormValues>;
  onSubmit: (queryText: string) => void;
  disabled: boolean;
  isLoading: boolean;
};

export function SearchForm({ form, onSubmit, disabled, isLoading }: SearchFormProps) {
  const { register, handleSubmit, control } = form;
  const queryText = useWatch({ control, name: "queryText" }) ?? "";
  const canSubmit = queryText.trim().length >= 3 && !disabled;

  function submit(values: SearchFormValues) {
    onSubmit(values.queryText);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      if (canSubmit) void handleSubmit(submit)();
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="flex w-full flex-col items-center gap-4">
      <div className="box-border w-full rounded-[14px] border border-ink/14 bg-card transition-[border-color,box-shadow] duration-200 ease-out focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/10">
        <textarea
          {...register("queryText")}
          onKeyDown={handleKeyDown}
          rows={4}
          maxLength={500}
          placeholder="Um astronauta preso sozinho em outro planeta, que usa ciência para sobreviver — com bastante humor…"
          className="box-border w-full resize-none border-0 bg-transparent px-6 pt-[22px] pb-2 text-left text-lg leading-[27px] text-ink text-pretty outline-none"
        />
        <div className="flex justify-end gap-3.5 px-5 pb-3.5 font-mono text-[11px] leading-4 tracking-[0.04em] text-muted-dim tabular-nums">
          <span>{queryText.length}/500</span>
          <span>{isAppleDevice() ? "⌘ + enter" : "Ctrl + enter"}</span>
        </div>
      </div>

      <button
        type="submit"
        disabled={!canSubmit}
        className="mt-1.5 flex h-13 items-center gap-2.5 rounded-full border-0 bg-accent px-7.5 text-[15px] leading-none font-semibold tracking-[0.01em] text-canvas transition-[transform,background-color] duration-200 ease-out hover:bg-accent-hover active:scale-[0.97] disabled:opacity-40"
      >
        {isLoading ? "Buscando…" : "Encontrar filmes"}
        <ArrowRight size={16} />
      </button>
    </form>
  );
}
