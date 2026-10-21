import type { MiddlewareFn } from "type-graphql";
import type { GraphQlContext } from "../graphql/contexts";

export const isAuth: MiddlewareFn<GraphQlContext> = async ({ context }, next) => {
    if (!context.user) {
        throw new Error("Authenticated")
    }

    return next()
}