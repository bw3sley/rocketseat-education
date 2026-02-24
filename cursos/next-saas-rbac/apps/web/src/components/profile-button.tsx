import { ChevronDown, LogOut } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";

import Link from "next/link";

import { auth } from "@/auth/auth";

function getInitials(name: string): string {
  const initials = name
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('')

  return initials
}

export async function ProfileButton() {
    const { user } = await auth();
 
    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-3 outline-none">
                <div className="flex flex-col items-end">
                    <span className="text-sm font-medium">{user.name}</span>
                    <span className="text-xs text-muted-foreground">{user.email}</span>
                </div>

                <Avatar className="size-8">
                    {user.avatar_url && <AvatarImage src={user.avatar_url} />}

                    {user.name && <AvatarFallback>{getInitials(user.name)}</AvatarFallback>}
                </Avatar>

                <ChevronDown className="size-4 text-muted-foreground" />
            </DropdownMenuTrigger>

            <DropdownMenuContent>
                <DropdownMenuItem asChild>
                    <a href="/api/auth/sign-out">
                        <LogOut className="size-4 mr-2" />
                        Sign Out
                    </a>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}