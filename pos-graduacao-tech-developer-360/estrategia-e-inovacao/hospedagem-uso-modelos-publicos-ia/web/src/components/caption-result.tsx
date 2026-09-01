import { Languages } from "lucide-react";

import { CaptionActions } from "@/components/caption-actions";
import { TranslatedCaption } from "@/components/translated-caption";
import type { CaptionStatus } from "@/hooks/use-caption-generator";

interface CaptionResultProps {
  status: CaptionStatus;
  caption: string | null;
  errorMessage: string | null;
  editing: boolean;
  translated: boolean;
  copied: boolean;
  isListening: boolean;
  onCaptionChange: (text: string) => void;
  onToggleTranslate: () => void;
  onToggleEdit: () => void;
  onCopy: () => void;
  onRegenerate: () => void;
  onListen: () => void;
}

export function CaptionResult({
  status,
  caption,
  errorMessage,
  editing,
  translated,
  copied,
  isListening,
  onCaptionChange,
  onToggleTranslate,
  onToggleEdit,
  onCopy,
  onRegenerate,
  onListen,
}: CaptionResultProps) {
  const isCentered = status === "idle" || status === "error";

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
          Caption
        </span>

        <button
          type="button"
          onClick={onToggleTranslate}
          className="flex items-center gap-1.5 whitespace-nowrap rounded-md border border-border px-2.5 py-1 font-mono text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Languages size={14} />
          {translated ? "Show original" : "Translate to PT-BR"}
        </button>
      </div>

      <div
        className={`flex min-h-40 flex-1 flex-col gap-3.5 rounded-xl border border-border bg-surface p-5 ${
          isCentered ? "justify-center" : "justify-start"
        }`}
      >
        {status === "idle" && (
          <p className="text-center font-body text-sm text-muted-foreground">
            Your generated caption will show up here once you add an image.
          </p>
        )}

        {status === "loading" && (
          <div className="flex flex-col gap-2">
            <div className="h-3 w-11/12 rounded bg-shimmer" />
            <div className="h-3 w-2/3 rounded bg-shimmer" />
          </div>
        )}

        {status === "error" && (
          <p className="text-center font-body text-sm text-muted-foreground">
            {errorMessage ?? "Fix the URL and try again — nothing to caption yet."}
          </p>
        )}

        {status === "result" && (
          <div className="flex h-full flex-col gap-3.5">
            <TranslatedCaption translated={translated} />

            {editing ? (
              <textarea
                value={caption ?? ""}
                onChange={(event) => onCaptionChange(event.target.value)}
                className="flex-1 resize-none border-none bg-transparent font-body text-base leading-relaxed text-foreground outline-none"
              />
            ) : (
              <p className="font-body text-base leading-relaxed text-foreground">
                {caption}
              </p>
            )}

            <CaptionActions
              editing={editing}
              copied={copied}
              isListening={isListening}
              onCopy={onCopy}
              onToggleEdit={onToggleEdit}
              onRegenerate={onRegenerate}
              onListen={onListen}
            />
          </div>
        )}
      </div>
    </div>
  );
}
