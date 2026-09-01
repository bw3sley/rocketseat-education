interface TranslatedCaptionProps {
  translated: boolean;
}

export function TranslatedCaption({ translated }: TranslatedCaptionProps) {
  if (!translated) {
    return null;
  }

  return (
    <span className="w-fit rounded border border-border px-1.5 py-0.5 font-mono text-xs text-muted-foreground">
      PT-BR
    </span>
  );
}
