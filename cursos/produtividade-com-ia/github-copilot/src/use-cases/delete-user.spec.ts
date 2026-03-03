import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryUserRepository } from '../repositories/in-memory/user-repository.js'
import { CreateUserUseCase } from './create-user.js'
import { DeleteUserUseCase } from './delete-user.js'

describe('DeleteUserUseCase', () => {
  let repository: InMemoryUserRepository
  let sut: DeleteUserUseCase

  beforeEach(() => {
    repository = new InMemoryUserRepository()
    sut = new DeleteUserUseCase(repository)
  })

  it('should delete a user', async () => {
    const createUser = new CreateUserUseCase(repository)
    const created = await createUser.execute({ name: 'Wesley', email: 'wesley@example.com' })

    await sut.execute(created.id)

    const users = await repository.findAll()
    expect(users).toHaveLength(0)
  })

  it('should throw if user does not exist', async () => {
    await expect(sut.execute('non-existing-id')).rejects.toThrow('User not found')
  })
})
