import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryUserRepository } from '../repositories/in-memory/user-repository.js'
import { CreateUserUseCase } from './create-user.js'
import { GetAllUsersUseCase } from './get-all-users.js'

describe('GetAllUsersUseCase', () => {
  let repository: InMemoryUserRepository
  let sut: GetAllUsersUseCase

  beforeEach(() => {
    repository = new InMemoryUserRepository()
    sut = new GetAllUsersUseCase(repository)
  })

  it('should return an empty list when there are no users', async () => {
    const users = await sut.execute()

    expect(users).toEqual([])
  })

  it('should return all users', async () => {
    const createUser = new CreateUserUseCase(repository)
    await createUser.execute({ name: 'Wesley', email: 'wesley@example.com' })
    await createUser.execute({ name: 'John', email: 'john@example.com' })

    const users = await sut.execute()

    expect(users).toHaveLength(2)
  })
})
