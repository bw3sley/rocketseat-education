import { CircleAlert } from "lucide-react";

import type { CaptionStatus } from "@/hooks/use-caption-generator";

interface ImagePreviewProps {
  status: CaptionStatus;
  url: string | null;
  errorMessage: string | null;
}

export function ImagePreview({ status, url, errorMessage }: ImagePreviewProps) {
  return (
    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-border bg-surface">
      {status === "idle" && (
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <div className="size-11 rounded-lg border-2 border-dashed border-border" />

          <p className="max-w-56 text-center text-sm">
            Paste a URL above to preview an image
          </p>
        </div>
      )}

      {status === "loading" && (
        <div className="size-9 animate-spin rounded-full border-4 border-border border-t-primary" />
      )}

      {status === "result" && url && (
        <img src={url} alt="Uploaded" className="size-full object-cover" />
      )}

      {status === "error" && (
        <div className="flex flex-col items-center gap-2 px-6 text-center text-destructive">
          <CircleAlert size={22} />

          <p className="text-sm">{errorMessage}</p>
        </div>
      )}
    </div>
  );
}
