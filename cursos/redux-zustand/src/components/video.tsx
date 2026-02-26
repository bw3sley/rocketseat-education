import ReactPlayer from "react-player";

import { Loader2 } from "lucide-react";

import { useCurrentLesson, useStore } from "../zustand-store";
import { useShallow } from "zustand/shallow";

export function Video() {
    const { currentLesson } = useCurrentLesson();

    const { isLoading, next } = useStore(useShallow(store => {
        return {
            isLoading: store.isLoading,
            next: store.next,
        }
    }));

    function handlePlayNext() {
        next()
    }

    return (
        <div className="w-full bg-zinc-950 aspect-video">
            {isLoading ? (
                <div className="flex h-full items-center justify-center">
                    <Loader2 className="size-6 text-zinc-400 animate-spin" />
                </div>
            ) : (

                <ReactPlayer
                    width="100%"
                    height="100%"
                    controls
                    playing
                    onEnded={handlePlayNext}
                    src={`https://www.youtube.com/watch?v=${currentLesson?.id}`}
                />
            )}
        </div>
    )
}