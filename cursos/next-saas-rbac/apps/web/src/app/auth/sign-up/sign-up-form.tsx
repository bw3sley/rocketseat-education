"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useFormState } from "@/hooks/use-form-state";

import Image from "next/image";
import Link from "next/link";

import { useRouter } from "next/navigation";

import { signUpAction } from "./actions";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

import { AlertTriangle, Loader2 } from "lucide-react";

import { signInWithGithub } from "../actions";

import githubIcon from "@/assets/github-icon.svg";

export function SignUpForm() {
    const router = useRouter();

    const [{ success, message, errors }, handleSubmit, isPending] = useFormState(
        signUpAction,
        () => router.push("/auth/sign-in")
    )

    return (
        <div className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
                {success === false && message && (
                    <Alert variant="destructive">
                        <AlertTriangle className="size-4" />
                    
                        <AlertTitle>Sign up failed!</AlertTitle>
                        
                        <AlertDescription>
                            <p>{message}</p>
                        </AlertDescription>
                    </Alert>
                )}
                <div className="space-y-1">
                    <Label htmlFor="name">Name</Label>
                    
                    <Input 
                        type="text" 
                        name="name" 
                        id="name" 
                        placeholder="Enter your name"
                    />

                    
                    {errors?.name && (
                        <span className="text-xs block font-medium text-red-500 dark:text-red-400">{errors.name[0]}</span>
                    )}
                </div>

                <div className="space-y-1">
                    <Label htmlFor="email">E-mail</Label>
                    
                    <Input 
                        type="email" 
                        name="email" 
                        id="email" 
                        placeholder="Enter your email"
                    />

                    {errors?.email && (
                        <span className="text-xs block font-medium text-red-500 dark:text-red-400">{errors.email[0]}</span>
                    )}
                </div>

                <div className="space-y-1">
                    <Label htmlFor="password">Password</Label>
                    
                    <Input 
                        type="password" 
                        name="password" 
                        id="password" 
                        placeholder="Enter your password" 
                    />

                    {errors?.password && (
                        <span className="text-xs block font-medium text-red-500 dark:text-red-400">{errors.password[0]}</span>
                    )}
                </div>

                <div className="space-y-1">
                    <Label htmlFor="password_confirmation">Confirm your password</Label>
                    
                    <Input 
                        type="password" 
                        name="password_confirmation" 
                        id="password_confirmation" 
                        placeholder="Enter your password" 
                    />

                    {errors?.password_confirmation && (
                        <span className="text-xs block font-medium text-red-500 dark:text-red-400">{errors.password_confirmation[0]}</span>
                    )}
                </div>

                <Button type="submit" className="w-full" disabled={isPending}>
                    {isPending ? (
                        <Loader2 className="size-4 animate-spin" />
                    ) : (
                        "Create account"
                    )}
                </Button>

                <Button variant="link" className="w-full" size="sm" asChild>
                    <Link href="/auth/sign-in">
                        Already registered? Sign in
                    </Link>
                </Button>
            </form>

            <Separator />

            <form onSubmit={signInWithGithub}>
                <Button variant="outline" className="w-full" type="submit">
                    <Image src={githubIcon} className="size-4 dark:invert" alt="" />

                    Sign up with GitHub
                </Button>
            </form>
        </div>
    )
}