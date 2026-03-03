import { Resolver, Mutation, Args, Int } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { User } from './models/user.model';

@Resolver(() => User)
export class AuthResolver {
    constructor(private readonly authService: AuthService) { }

    @Mutation(() => User, { nullable: true })
    async login(
        @Args('email', { type: () => String }) email: string,
        @Args('password', { type: () => String }) password: string,
    ) {
        return this.authService.login(email, password);
    }
}
