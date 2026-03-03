import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryUserRepository } from '../repositories/in-memory/user-repository.js'
import { CreateUserUseCase } from './create-user.js'
import { GetUserByIdUseCase } from './get-user-by-id.js'

describe('GetUserByIdUseCase', () => {
  let repository: InMemoryUserRepository
  let sut: GetUserByIdUseCase

  beforeEach(() => {
    repository = new InMemoryUserRepository()
    sut = new GetUserByIdUseCase(repository)
  })

  it('should return a user by id', async () => {
    const createUser = new CreateUserUseCase(repository)
    const created = await createUser.execute({ name: 'Wesley', email: 'wesley@example.com' })

    const user = await sut.execute(created.id)

    expect(user.id).toBe(created.id)
    expect(user.name).toBe('Wesley')
  })

  it('should throw if user does not exist', async () => {
    await expect(sut.execute('non-existing-id')).rejects.toThrow('User not found')
  })
})
