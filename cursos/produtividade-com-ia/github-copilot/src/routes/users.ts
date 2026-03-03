import type { FastifyInstance } from 'fastify'
import { UserController } from '../controllers/user-controller.js'
import { DrizzleUserRepository } from '../repositories/drizzle-repository/user-repository.js'
import { CreateUserUseCase } from '../use-cases/create-user.js'
import { DeleteUserUseCase } from '../use-cases/delete-user.js'
import { GetAllUsersUseCase } from '../use-cases/get-all-users.js'
import { GetUserByIdUseCase } from '../use-cases/get-user-by-id.js'
import { UpdateUserUseCase } from '../use-cases/update-user.js'
import { createUserRoute } from './users/create.js'
import { deleteUserRoute } from './users/delete.js'
import { getAllUsersRoute } from './users/get-all.js'
import { getUserByIdRoute } from './users/get-by-id.js'
import { updateUserRoute } from './users/update.js'

export async function userRoutes(app: FastifyInstance) {
  const repository = new DrizzleUserRepository()

  const controller = new UserController({
    createUserUseCase: new CreateUserUseCase(repository),
    getUserByIdUseCase: new GetUserByIdUseCase(repository),
    getAllUsersUseCase: new GetAllUsersUseCase(repository),
    updateUserUseCase: new UpdateUserUseCase(repository),
    deleteUserUseCase: new DeleteUserUseCase(repository),
  })

  createUserRoute(app, controller)
  getAllUsersRoute(app, controller)
  getUserByIdRoute(app, controller)
  updateUserRoute(app, controller)
  deleteUserRoute(app, controller)
}
