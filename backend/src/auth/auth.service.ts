import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService) { }

    async login(email: string, password: string) {
        const user = await this.prisma.user.findUnique({
            where: { email },
        });

        if (user && user.password === password) {
            return user;
        }
        return null;
    }

    async getAllUsers() {
        return this.prisma.user.findMany();
    }
}
