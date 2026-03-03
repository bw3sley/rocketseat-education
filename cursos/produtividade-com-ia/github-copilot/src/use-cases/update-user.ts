import { User } from '../entities/user.js'
import type { IUserRepository } from '../repositories/user-repository.js'

interface UpdateUserInput {
  id: string
  name?: string
  email?: string
}

export class UpdateUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(input: UpdateUserInput): Promise<User> {
    const existing = await this.userRepository.findById(input.id)

    if (!existing) {
      throw new Error('User not found')
    }

    if (input.email && input.email !== existing.email) {
      const emailInUse = await this.userRepository.findByEmail(input.email)

      if (emailInUse) {
        throw new Error('Email already in use')
      }
    }

    const updated = User.restore({
      id: existing.id,
      name: input.name ?? existing.name,
      email: input.email ?? existing.email,
      createdAt: existing.createdAt,
    })

    await this.userRepository.update(updated)

    return updated
  }
}
