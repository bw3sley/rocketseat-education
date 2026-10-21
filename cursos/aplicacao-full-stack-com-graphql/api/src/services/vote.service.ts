import { prisma } from "../lib/prisma";

export class VoteService {
    async toggleVote(userId: string, ideaId: string): Promise<boolean> {
        const existingVote = await prisma.vote.findUnique({
            where: {
                userId_ideaId: {
                    userId,
                    ideaId
                }
            }
        })

        if (existingVote) {
            await prisma.vote.delete({
                where: {
                    userId_ideaId: {
                        userId,
                        ideaId
                    } 
                }
            })
        }

        else {
            await prisma.vote.create({
                data: {
                    userId, ideaId
                }
            })
        }

        return true
    }

    async listVotesByIdea(ideaId: string) {
        return prisma.vote.findMany({
            where: {
                ideaId
            }
        })
    }

    async countVotes(ideaId: string) {
        return prisma.vote.count({
            where: {
                ideaId
            }
        })
    }
}