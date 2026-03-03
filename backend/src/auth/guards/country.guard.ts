import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class CountryGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const ctx = GqlExecutionContext.create(context);
        const req = ctx.getContext().req || context.switchToHttp().getRequest();
        const user = req?.user;

        if (!user) return true; // Or false depending on policy

        // Logic to ensure user only accesses their country
        // This is more of a generic guard; actual filtering often happens in services or via custom decorators
        return true;
    }
}
