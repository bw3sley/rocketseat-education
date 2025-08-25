import { Either, right } from '@/core/either'

import type { QuestionDetails } from '../../enterprise/entities/value-objects/question-details'

import { QuestionsRepository } from '../repositories/questions-repository'

import { Injectable } from '@nestjs/common'

interface GetQuestionBySlugUseCaseRequest {
  slug: string
}

type GetQuestionBySlugUseCaseResponse = Either<
  null,
  {
    question: QuestionDetails
  }
>

@Injectable()
export class GetQuestionBySlugUseCase {
  constructor(private questionsRepository: QuestionsRepository) {}

  async execute({
    slug,
  }: GetQuestionBySlugUseCaseRequest): Promise<GetQuestionBySlugUseCaseResponse> {
    const question = await this.questionsRepository.findDetailsBySlug(slug)

    if (!question) {
      throw new Error('Question not found.')
    }

    return right({
      question,
    })
  }
}
