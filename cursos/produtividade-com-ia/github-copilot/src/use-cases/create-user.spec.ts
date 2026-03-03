import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryUserRepository } from '../repositories/in-memory/user-repository.js'
import { CreateUserUseCase } from './create-user.js'

describe('CreateUserUseCase', () => {
  let repository: InMemoryUserRepository
  let sut: CreateUserUseCase

  beforeEach(() => {
    repository = new InMemoryUserRepository()
    sut = new CreateUserUseCase(repository)
  })

  it('should create a user successfully', async () => {
    const user = await sut.execute({ name: 'Wesley', email: 'wesley@example.com' })

    expect(user.id).toBeDefined()
    expect(user.name).toBe('Wesley')
    expect(user.email).toBe('wesley@example.com')
    expect(user.createdAt).toBeInstanceOf(Date)
  })

  it('should persist the user in the repository', async () => {
    await sut.execute({ name: 'Wesley', email: 'wesley@example.com' })

    const users = await repository.findAll()
    expect(users).toHaveLength(1)
  })

  it('should not allow creating a user with a duplicate email', async () => {
    await sut.execute({ name: 'Wesley', email: 'wesley@example.com' })

    await expect(
      sut.execute({ name: 'Other', email: 'wesley@example.com' }),
    ).rejects.toThrow('Email already in use')
  })
})
