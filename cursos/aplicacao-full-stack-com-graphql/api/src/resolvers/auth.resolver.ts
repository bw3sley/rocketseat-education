import { Arg, Mutation, Resolver, UseMiddleware } from 'type-graphql'

import { LoginOutput, RegisterOutput } from '../dtos/outputs/auth.output'
import { LoginInput, RegisterInput } from '../dtos/inputs/auth.input'

import { AuthService } from '../services/auth.service'

@Resolver()
export class AuthResolver {
    private authService = new AuthService()

    @Mutation(() => LoginOutput)
    async login(
        @Arg('data', () => LoginInput) data: LoginInput
    ): Promise<LoginOutput> {
        return this.authService.login(data)
    }

    @Mutation(() => RegisterOutput)
    async register(
        @Arg('data', () => RegisterInput) data: RegisterInput
    ): Promise<RegisterOutput> {
        return this.authService.register(data)
    }
}