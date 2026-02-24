"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

import { OrganizationForm } from "../../org/organization-form";

import { useRouter } from "next/navigation";

export default function CreateOrganization() {
    const router = useRouter()

    function onDismiss() {
        router.back()
    }

    return (
        <Sheet defaultOpen onOpenChange={onDismiss}>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Create organization</SheetTitle>
                </SheetHeader>

                <div className="px-4">
                    <OrganizationForm />
                </div>
            </SheetContent>
        </Sheet>
    )
}