import { create } from "zustand";

import { api } from "../lib/axios";

import { useShallow } from "zustand/react/shallow";

interface Course {
    id: number;
    modules: Array<{
        id: number;
        title: string;
        lessons: Array<{
            id: string;
            title: string;
            duration: string;
        }>
    }>
}

export interface PlayerState {
    currentModuleIndex: number;
    currentLessonIndex: number;

    course: Course | null;
    isLoading: boolean;

    play: (moduleAndLessonIndex: [number, number]) => void;
    next: () => void;
    load: (courseId: number) => Promise<void>;
}

export const useStore = create<PlayerState>((set, get) => {
    return {
        course: null,
        currentModuleIndex: 0,
        currentLessonIndex: 0,
        isLoading: false,

        load: async (courseId: number) => {
            set({ isLoading: true })

            const response = await api(`http://localhost:3000/courses/${courseId}`);

            set({ course: response.data, isLoading: false })
        },

        play: (moduleAndLessonIndex: [number, number]) => {
            const [moduleIndex, lessonIndex] = moduleAndLessonIndex;
            
            set({
                currentModuleIndex: moduleIndex,
                currentLessonIndex: lessonIndex,
            })
        },

        next: () => {
            const { currentLessonIndex, currentModuleIndex, course } = get()

            const nextLessonIndex = currentLessonIndex + 1;
            const nextLesson = course?.modules[currentModuleIndex].lessons[nextLessonIndex];

            if (nextLesson) {
                set({ currentLessonIndex: nextLessonIndex })
            }

            else {
                const nextModuleIndex = currentModuleIndex + 1;
                const nextModule = course?.modules[nextModuleIndex];

                if (nextModule) {
                    set({
                        currentModuleIndex: nextModuleIndex,
                        currentLessonIndex: 0,
                    })
                }
            }
        }
    }
})

export const useCurrentLesson = () => {
  return useStore(
    useShallow((state) => {
      const currentModule = state.course?.modules[state.currentModuleIndex]
      const currentLesson = currentModule?.lessons[state.currentLessonIndex]

      return { currentModule, currentLesson }
    })
  )
}