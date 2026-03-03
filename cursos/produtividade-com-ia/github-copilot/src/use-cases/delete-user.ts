import type { IUserRepository } from '../repositories/user-repository.js'

export class DeleteUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(id: string): Promise<void> {
    const existing = await this.userRepository.findById(id)

    if (!existing) {
      throw new Error('User not found')
    }

    await this.userRepository.delete(id)
  }
}
