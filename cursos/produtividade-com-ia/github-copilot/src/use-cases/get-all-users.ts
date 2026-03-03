import type { User } from '../entities/user.js'

import type { IUserRepository } from '../repositories/user-repository.js'

export class GetAllUsersUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(): Promise<User[]> {
    return this.userRepository.findAll()
  }
}
