import type { FastifyReply, FastifyRequest } from 'fastify'
import type { CreateUserUseCase } from '../use-cases/create-user.js'
import type { DeleteUserUseCase } from '../use-cases/delete-user.js'
import type { GetAllUsersUseCase } from '../use-cases/get-all-users.js'
import type { GetUserByIdUseCase } from '../use-cases/get-user-by-id.js'
import type { UpdateUserUseCase } from '../use-cases/update-user.js'

interface UserControllerDeps {
  createUserUseCase: CreateUserUseCase
  getUserByIdUseCase: GetUserByIdUseCase
  getAllUsersUseCase: GetAllUsersUseCase
  updateUserUseCase: UpdateUserUseCase
  deleteUserUseCase: DeleteUserUseCase
}

export class UserController {
  constructor(private readonly deps: UserControllerDeps) {}

  async create(request: FastifyRequest, reply: FastifyReply) {
    const { name, email } = request.body as { name: string; email: string }

    const user = await this.deps.createUserUseCase.execute({ name, email })

    return reply.status(201).send(user)
  }

  async getById(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string }

    const user = await this.deps.getUserByIdUseCase.execute(id)

    return reply.send(user)
  }

  async getAll(_request: FastifyRequest, reply: FastifyReply) {
    const users = await this.deps.getAllUsersUseCase.execute()

    return reply.send(users)
  }

  async update(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string }
    const { name, email } = request.body as { name?: string; email?: string }

    const user = await this.deps.updateUserUseCase.execute({ id, name, email })

    return reply.send(user)
  }

  async delete(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string }

    await this.deps.deleteUserUseCase.execute(id)

    return reply.status(204).send()
  }
}
