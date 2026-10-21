import { Arg, Ctx, Mutation, Query, Resolver, UseMiddleware } from 'type-graphql'
import { UserModel } from '../models/user.model'
import { UserService } from '../services/user.service'
import { isAuth } from '../middlewares/auth.middleware'
import { CreateUserInput, UpdateUserInput } from '../dtos/inputs/user.input'
import type { GraphQlContext } from '../graphql/contexts'

@Resolver(() => UserModel)
@UseMiddleware(isAuth)
export class UserResolver {
    private userService = new UserService()

    @Mutation(() => UserModel)
    async createUser(
        @Arg('data', () => CreateUserInput) data: CreateUserInput
    ): Promise<UserModel> {
        return this.userService.createUser(data)
    }

    @Mutation(() => UserModel)
    async updateUser(
        @Arg('id', () => String) id: string,
        @Arg('data', () => UpdateUserInput) data: UpdateUserInput
    ): Promise<UserModel> {
        return this.userService.updateUser(id, data)
    }

    @Mutation(() => Boolean)
    async deleteUser(
        @Arg('id', () => String) id: string,
        @Ctx() ctx: GraphQlContext
    ): Promise<boolean> {
        if (ctx.user === id) throw new Error('Você não pode excluir a si mesmo.')
        return this.userService.deleteUser(id)
    }

    @Query(() => UserModel)
    async getUser(@Arg('id', () => String) id: string): Promise<UserModel> {
        return this.userService.findUser(id)
    }

    @Query(() => [UserModel])
    async listUsers(): Promise<UserModel[]> {
        return this.userService.listUsers()
    }
}