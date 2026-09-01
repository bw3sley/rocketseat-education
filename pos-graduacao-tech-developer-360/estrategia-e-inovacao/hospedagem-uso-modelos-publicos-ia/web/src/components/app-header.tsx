import { useForm } from "react-hook-form";

import { ThemeToggle } from "@/components/theme-toggle";
import type { CaptionStatus } from "@/hooks/use-caption-generator";

interface AppHeaderProps {
  status: CaptionStatus;
  onSubmitUrl: (url: string) => void;
}

interface UrlFormData {
  imageUrl: string;
}

export function AppHeader({ status, onSubmitUrl }: AppHeaderProps) {
  const { register, handleSubmit } = useForm<UrlFormData>({
    defaultValues: { imageUrl: "" },
  });

  function onSubmit(data: UrlFormData) {
    onSubmitUrl(data.imageUrl);
  }

  const isLoading = status === "loading";

  return (
    <header className="flex h-16 items-center justify-between gap-5 border-b border-border bg-surface px-8">
      <div className="flex shrink-0 items-center gap-2.5">
        <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-2 font-display text-sm font-bold text-primary-foreground">
          C
        </div>

        <span className="font-display text-base font-semibold tracking-tight text-foreground">
          Captionly
        </span>

        <span className="ml-0.5 rounded border border-primary px-1.5 py-0.5 font-mono text-xs font-medium tracking-wider text-primary">
          BETA
        </span>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex max-w-lg flex-1 items-stretch"
      >
        <input
          type="text"
          placeholder="https://example.com/photo.jpg"
          className="min-w-0 flex-1 rounded-l-lg border border-r-0 border-border bg-input px-3 py-2 font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          {...register("imageUrl")}
        />

        <button
          type="submit"
          disabled={isLoading}
          className="shrink-0 whitespace-nowrap rounded-r-lg border border-primary bg-primary px-4 py-2 font-display text-sm font-semibold text-primary-foreground transition-opacity disabled:opacity-70"
        >
          {isLoading ? "Generating…" : "Generate"}
        </button>
      </form>

      <ThemeToggle />
    </header>
  );
}
