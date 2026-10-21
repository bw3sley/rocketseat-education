import type { ExpressContextFunctionArgument } from "@as-integrations/express5";
import { verifyJwt, type JwtPayload } from "../../utils/jwt";

export type GraphQlContext = {
    user: string | undefined,
    token: string | undefined,
    req: ExpressContextFunctionArgument["req"]
    res: ExpressContextFunctionArgument["res"]
}

export async function buildContext({ req, res }: ExpressContextFunctionArgument): Promise<GraphQlContext> {
    const authHeader = req.headers.authorization

    let user: string | undefined
    let token: string | undefined

    if (authHeader?.startsWith("Bearer ")) {
        token = authHeader.substring("Bearer ".length)

        try {
            const payload = verifyJwt(token) as JwtPayload

            user = payload.id
        }

        catch (error) {}
    }

    return { user, token, req, res }
}