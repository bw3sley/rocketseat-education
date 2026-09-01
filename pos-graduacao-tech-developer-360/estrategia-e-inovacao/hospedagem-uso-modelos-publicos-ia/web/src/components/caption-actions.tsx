import { Check, Copy, Edit3, RotateCw, Volume2 } from "lucide-react";

import { cn } from "@/lib/cn";

interface CaptionActionsProps {
  editing: boolean;
  copied: boolean;
  isListening: boolean;
  onCopy: () => void;
  onToggleEdit: () => void;
  onRegenerate: () => void;
  onListen: () => void;
}

const buttonClassName =
  "flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 font-mono text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";

export function CaptionActions({
  editing,
  copied,
  isListening,
  onCopy,
  onToggleEdit,
  onRegenerate,
  onListen,
}: CaptionActionsProps) {
  return (
    <div className="mt-auto flex gap-2">
      <button type="button" onClick={onCopy} className={buttonClassName}>
        <Copy size={14} />
        {copied ? "Copied" : "Copy"}
      </button>

      <button type="button" onClick={onToggleEdit} className={buttonClassName}>
        {editing ? <Check size={14} /> : <Edit3 size={14} />}
        {editing ? "Save" : "Edit"}
      </button>

      <button type="button" onClick={onRegenerate} className={buttonClassName}>
        <RotateCw size={14} />
        Regenerate
      </button>

      <button
        type="button"
        onClick={onListen}
        disabled={isListening}
        aria-label="Listen to caption"
        className={cn(buttonClassName, "px-2")}
      >
        <Volume2 size={14} className={isListening ? "animate-pulse" : undefined} />
      </button>
    </div>
  );
}
