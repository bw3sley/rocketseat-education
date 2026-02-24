import { getMembership } from "@/http/get-membership";
import { getProfile } from "@/http/get-profile";
import { defineAbilityFor } from "@saas/auth";

import { cookies } from "next/headers";

import { redirect } from "next/navigation";

export async function isAuthenticated() {
    const cookiesStore = await cookies();

    const token = cookiesStore.get("token")?.value;

    return Boolean(token);
}

export async function getCurrentOrg() {
    const cookiesStore = await cookies();
    
    const currentOrg = cookiesStore.get("org")?.value;

    return currentOrg ?? null;
}

export async function getCurrentMembership() {
    const org = await getCurrentOrg();

    if (!org) {
        return null;
    }

    const { membership } = await getMembership(org);

    return membership;
}

export async function ability() {
    const membership = await getCurrentMembership();

    if (!membership) {
        return null;
    }

    const ability = defineAbilityFor({
        id: membership.userId,
        role: membership.role
    })

    return ability;
}

export async function auth() {
    const cookiesStore = await cookies();

    const token = cookiesStore.get("token")?.value;

    if (!token) {
        redirect("/auth/sign-in");
    }

    try {
        const { user } = await getProfile();

        return { user };
    }

    catch {}

    redirect("/api/auth/sign-out");
}