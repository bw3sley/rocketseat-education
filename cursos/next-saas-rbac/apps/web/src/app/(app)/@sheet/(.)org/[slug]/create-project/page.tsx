"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

import { useRouter } from "next/navigation";

import { ProjectForm } from "@/app/(app)/org/[slug]/create-project/project-form";

export default function CreateProject() {
    const router = useRouter()

    function onDismiss() {
        router.back()
    }

    return (
        <Sheet defaultOpen onOpenChange={onDismiss}>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Create project</SheetTitle>
                </SheetHeader>

                <div className="px-4">
                    <ProjectForm />
                </div>
            </SheetContent>
        </Sheet>
    )
}