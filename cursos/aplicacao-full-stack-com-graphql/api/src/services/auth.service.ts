import type { LoginInput, RegisterInput } from "../dtos/inputs/auth.input";

import { prisma } from "../lib/prisma";
import type { UserModel } from "../models/user.model";

import { comparePassword, hashPassword } from "../utils/hash";

import { signJwt } from "../utils/jwt";

export class AuthService {
    async login(data: LoginInput) {
        const existingUser = await prisma.user.findUnique({
            where: {
                email: data.email
            }
        })

        if (!existingUser) {
            throw new Error("Usuário não encontrado")
        }

        const compare = existingUser.password && await comparePassword(data.password, existingUser.password)

        if (!compare) {
            throw new Error("Credenciais inválidas")
        }

        return this.generateTokens(existingUser)
    }

    async register(data: RegisterInput) {
        const existingUser = await prisma.user.findUnique({
            where: {
                email: data.email
            }
        })

        if (existingUser) {
            throw new Error("E-mail já cadastrado!")
        }

        const passwordHash = await hashPassword(data.password);

        const user = await prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: passwordHash,
                role: "member"
            }
        })

        return this.generateTokens(user)
    }

    generateTokens(user: UserModel) {
        const token = signJwt({
            id: user.id,
            email: user.email
        }, "15m")

        const refreshToken = signJwt({
            id: user.id,
            email: user.email
        }, "1d")

        return { token, refreshToken, user }
    }
}
