import { eq } from 'drizzle-orm'
import { User } from '../../entities/user.js'
import type { IUserRepository } from '../user-repository.js'
import { db } from '../../services/drizzle.js'
import { users } from '../../infrastructure/db/schema.js'

export class DrizzleUserRepository implements IUserRepository {
  async findById(id: string): Promise<User | null> {
    const record = await db.select().from(users).where(eq(users.id, id)).get()

    if (!record) return null

    return User.restore({
      id: record.id,
      name: record.name,
      email: record.email,
      createdAt: record.createdAt,
    })
  }

  async findByEmail(email: string): Promise<User | null> {
    const record = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .get()

    if (!record) return null

    return User.restore({
      id: record.id,
      name: record.name,
      email: record.email,
      createdAt: record.createdAt,
    })
  }

  async findAll(): Promise<User[]> {
    const records = await db.select().from(users).all()

    return records.map((record) =>
      User.restore({
        id: record.id,
        name: record.name,
        email: record.email,
        createdAt: record.createdAt,
      }),
    )
  }

  async create(user: User): Promise<void> {
    await db.insert(users).values({
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    })
  }

  async update(user: User): Promise<void> {
    await db
      .update(users)
      .set({
        name: user.name,
        email: user.email,
      })
      .where(eq(users.id, user.id))
  }

  async delete(id: string): Promise<void> {
    await db.delete(users).where(eq(users.id, id))
  }
}
