import type { CreateIdeaInput, UpdateIdeaInput } from "../dtos/inputs/idea.input"
import { prisma } from "../lib/prisma"

export class IdeaService {
    async createIdea(data: CreateIdeaInput, authorId: string) {
        return prisma.idea.create({
            data: {
                title: data.title,
                description: data.description,
                authorId: authorId,
            },
        })
    }

    async listIdeas() {
        return prisma.idea.findMany()
    }

    async deleteIdea(id: string) {
        const findIdea = await prisma.idea.findUnique({
            where: {
                id,
            },
        })

        if (!findIdea) {
            throw new Error('Ideia não encontrada')
        }

        return prisma.idea.delete({
            where: {
                id,
            },
        })
    }

    async findIdeaById(id: string) {
        return prisma.idea.findUniqueOrThrow({
            where: {
                id,
            },
        })
    }

    async getIdea(id: string) {
        const idea = await prisma.idea.findUnique({
            where: {
                id,
            },
        })

        if (!idea) {
            throw new Error('Ideia não encontrada')
        }

        return idea
    }

    async updateIdea(id: string, data: UpdateIdeaInput) {
        const idea = await prisma.idea.findUnique({
            where: {
                id,
            },
        })

        if (!idea) {
            throw new Error('Ideia não encontrada')
        }

        return prisma.idea.update({
            where: {
                id
            },

            data: {
                title: data.title,
                description: data.description,
            },
        })
    }
}
