import type { User } from '../entities/user.js'

import type { IUserRepository } from '../repositories/user-repository.js'

export class GetUserByIdUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(id: string): Promise<User> {
    const user = await this.userRepository.findById(id)

    if (!user) {
      throw new Error('User not found')
    }

    return user
  }
}
