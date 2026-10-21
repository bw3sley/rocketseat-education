import type { CreateUserInput, UpdateUserInput } from "../dtos/inputs/user.input";
import { prisma } from "../lib/prisma";

export class UserService {
    async createUser(data: CreateUserInput) {
        const findUser = await prisma.user.findUnique({
            where: {
                email: data.email,
                role: "member"
            }
        })

        if (findUser) {
            throw new Error("User já cadastrado")
        }

        return prisma.user.create({
            data: {
                name: data.name,
                email: data.email
            }
        })
    }

    async findUser(id: string) {
        const user = await prisma.user.findUnique({
            where: {
                id
            }
        })

        if (!user) {
            throw new Error("Usuário não encontrado")
        } 

        return user
    }

    async listUsers() {
        return prisma.user.findMany()
    }

    async updateUser(id: string, data: UpdateUserInput) {
        const user = await prisma.user.findUnique({
            where: { 
                id
            }
        })

        if (!user) {
            throw new Error("Usuário não encontrado")
        }

        return prisma.user.update({
            where: {
                id
            },

            data: {
                name: data.name ?? undefined,
                role: data.role ?? undefined
            }
        })
    }

    async deleteUser(id: string) {
        const user = await prisma.user.findUnique({
            where: {
                id
            }
        })

        if (!user) {
            throw new Error("Usuário não encontrado")
        }

        await prisma.user.delete({
            where: {
                id
            }
        })

        return true
    }
}
