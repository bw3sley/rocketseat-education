import { User } from '../entities/user.js'

import type { IUserRepository } from '../repositories/user-repository.js'

interface CreateUserInput {
  name: string
  email: string
}

export class CreateUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(input: CreateUserInput): Promise<User> {
    const existing = await this.userRepository.findByEmail(input.email)

    if (existing) {
      throw new Error('Email already in use')
    }

    const user = User.create({
      id: crypto.randomUUID(),
      name: input.name,
      email: input.email,
      createdAt: new Date(),
    })

    await this.userRepository.create(user)

    return user
  }
}
