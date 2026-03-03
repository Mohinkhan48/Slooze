import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (!requiredRoles) {
            return true;
        }
        const ctx = GqlExecutionContext.create(context);
        const req = ctx.getContext().req || context.switchToHttp().getRequest();
        const user = req.user;

        // In our "fake auth", we assume the user object is already on the request
        // This will be handled by a simple middleware or another guard in Phase 2/3
        // For now, let's just check if user exists and has a role
        return requiredRoles.some((role) => user?.role?.includes(role));
    }
}
