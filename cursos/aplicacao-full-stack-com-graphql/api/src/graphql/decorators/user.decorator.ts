import { createParameterDecorator, type ResolverData } from "type-graphql";
import type { GraphQlContext } from "../contexts";
import { UserModel } from "../../models/user.model";
import { prisma } from "../../lib/prisma";

export function GqlUser() {
    return createParameterDecorator(async ({ context }: ResolverData<GraphQlContext>): Promise<UserModel> => {
        if (!context?.user) throw new Error("Authentication required")

        return prisma.user.findUniqueOrThrow({
            where: { id: context.user }
        })
    })
}
