import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryUserRepository } from '../repositories/in-memory/user-repository.js'
import { CreateUserUseCase } from './create-user.js'
import { UpdateUserUseCase } from './update-user.js'

describe('UpdateUserUseCase', () => {
  let repository: InMemoryUserRepository
  let sut: UpdateUserUseCase

  beforeEach(() => {
    repository = new InMemoryUserRepository()
    sut = new UpdateUserUseCase(repository)
  })

  it('should update the user name', async () => {
    const createUser = new CreateUserUseCase(repository)
    const created = await createUser.execute({ name: 'Wesley', email: 'wesley@example.com' })

    const updated = await sut.execute({ id: created.id, name: 'Wesley Updated' })

    expect(updated.name).toBe('Wesley Updated')
    expect(updated.email).toBe('wesley@example.com')
  })

  it('should update the user email', async () => {
    const createUser = new CreateUserUseCase(repository)
    const created = await createUser.execute({ name: 'Wesley', email: 'wesley@example.com' })

    const updated = await sut.execute({ id: created.id, email: 'new@example.com' })

    expect(updated.email).toBe('new@example.com')
  })

  it('should throw if user does not exist', async () => {
    await expect(
      sut.execute({ id: 'non-existing-id', name: 'Wesley' }),
    ).rejects.toThrow('User not found')
  })

  it('should not allow updating to an email already in use', async () => {
    const createUser = new CreateUserUseCase(repository)
    await createUser.execute({ name: 'Wesley', email: 'wesley@example.com' })
    const second = await createUser.execute({ name: 'John', email: 'john@example.com' })

    await expect(
      sut.execute({ id: second.id, email: 'wesley@example.com' }),
    ).rejects.toThrow('Email already in use')
  })
})
