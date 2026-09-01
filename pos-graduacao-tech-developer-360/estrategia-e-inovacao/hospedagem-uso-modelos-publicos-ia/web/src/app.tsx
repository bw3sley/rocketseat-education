import { AppHeader } from "@/components/app-header";
import { ImagePreview } from "@/components/image-preview";
import { CaptionResult } from "@/components/caption-result";
import { AudioPlayer } from "@/components/audio-player";
import { useCaptionGenerator } from "@/hooks/use-caption-generator";

export function App() {
  const {
    status,
    errorMessage,
    imageUrl,
    caption,
    translated,
    editing,
    copied,
    audioUrl,
    isListening,
    submitUrl,
    regenerate,
    toggleTranslate,
    toggleEdit,
    updateCaptionText,
    copy,
    listen,
  } = useCaptionGenerator();

  return (
    <div className="bg-dot-grid min-h-screen bg-background text-foreground transition-colors">
      <AppHeader status={status} onSubmitUrl={submitUrl} />

      <main className="mx-auto grid max-w-5xl grid-cols-1 gap-7 px-8 pt-10 pb-20 md:grid-cols-5">
        <div className="flex flex-col gap-2.5 md:col-span-3">
          <span className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
            Image
          </span>

          <ImagePreview status={status} url={imageUrl} errorMessage={errorMessage} />
        </div>

        <div className="md:col-span-2">
          <CaptionResult
            status={status}
            caption={caption}
            errorMessage={errorMessage}
            editing={editing}
            translated={translated}
            copied={copied}
            isListening={isListening}
            onCaptionChange={updateCaptionText}
            onToggleTranslate={toggleTranslate}
            onToggleEdit={toggleEdit}
            onCopy={copy}
            onRegenerate={regenerate}
            onListen={listen}
          />
        </div>
      </main>

      <AudioPlayer src={audioUrl} />
    </div>
  );
}
