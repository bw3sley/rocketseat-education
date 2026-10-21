import type { CreateCommentInput } from "../dtos/inputs/comment.input";
import { prisma } from "../lib/prisma";

export class CommentService {
    async create(ideaId: string, authorId: string, data: CreateCommentInput) {
        const findIdea = await prisma.idea.findUnique({
            where: {
                id: ideaId
            }
        })

        if (!findIdea) {
            throw new Error("Idea not found")
        }

        return prisma.comment.create({
            data: {
                ideaId,
                authorId,
                content: data.content
            }
        })
    }

    async listCommentsByIdea(ideaId: string) {
        return prisma.comment.findMany({
            where: {
                ideaId
            }
        })
    }
}