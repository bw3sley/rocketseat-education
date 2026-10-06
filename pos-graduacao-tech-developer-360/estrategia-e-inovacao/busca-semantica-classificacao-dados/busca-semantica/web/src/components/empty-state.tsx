import type { ErrorKind } from "../hooks/use-movie-search";
import { MIN_SCORE } from "../constants/ui";

type EmptyStateProps = {
  errorKind: ErrorKind;
  error: string | null;
  hasNearest: boolean;
  onShowNearest: () => void;
  onRetry: () => void;
  onUseExample: () => void;
};

export function EmptyState({ errorKind, error, hasNearest, onShowNearest, onRetry, onUseExample }: EmptyStateProps) {
  const isError = errorKind !== null;
  const kicker = isError ? "erro de projeção" : "sessão vazia";
  const title = isError ? "Algo deu errado" : "Nada chegou perto";
  const minScorePercent = Math.round(MIN_SCORE * 100);
  const description = isError
    ? `${error ?? "Não foi possível buscar agora."} Verifique sua conexão e tente novamente.`
    : `Nenhum filme passou de ${minScorePercent}% de proximidade. Tente descrever o tema, o tom ou a época do filme.`;

  return (
    <div className="flex w-full flex-col items-center gap-3.5 border-t border-ink/10 pt-11">
      <div className="font-mono text-[11px] leading-none font-medium tracking-[0.28em] text-muted-dim uppercase">
        {kicker}
      </div>
      <h2 className="m-0 font-serif text-[42px] leading-none italic">{title}</h2>
      <p className="m-0 max-w-[420px] text-[15px] leading-[23px] text-muted text-pretty">{description}</p>

      <div className="mt-1.5 flex flex-wrap justify-center gap-2.5">
        {!isError && hasNearest && (
          <button
            type="button"
            onClick={onShowNearest}
            className="h-11 rounded-full border-0 bg-accent px-5 text-sm leading-none font-semibold text-canvas"
          >
            Ver os mais próximos mesmo assim
          </button>
        )}
        <button
          type="button"
          onClick={isError ? onRetry : onUseExample}
          className="h-11 rounded-full border border-ink/18 bg-transparent px-5 text-sm leading-none font-medium text-ink transition-colors duration-200 ease-out hover:border-ink/40"
        >
          {isError ? "Tentar novamente" : "Usar um exemplo"}
        </button>
      </div>
    </div>
  );
}
