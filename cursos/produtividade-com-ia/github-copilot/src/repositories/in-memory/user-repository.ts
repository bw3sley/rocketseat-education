import type { User } from '../../entities/user.js'
import type { IUserRepository } from '../user-repository.js'

export class InMemoryUserRepository implements IUserRepository {
  private items: User[] = []

  async findById(id: string): Promise<User | null> {
    return this.items.find((user) => user.id === id) ?? null
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.items.find((user) => user.email === email) ?? null
  }

  async findAll(): Promise<User[]> {
    return [...this.items]
  }

  async create(user: User): Promise<void> {
    this.items.push(user)
  }

  async update(user: User): Promise<void> {
    const index = this.items.findIndex((u) => u.id === user.id)

    if (index === -1) {
      throw new Error('User not found')
    }

    this.items[index] = user
  }

  async delete(id: string): Promise<void> {
    this.items = this.items.filter((user) => user.id !== id)
  }
}
