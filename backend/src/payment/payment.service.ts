import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PaymentService {
    constructor(private prisma: PrismaService) { }

    async createPaymentMethod(name: string, type: string) {
        const existing = await this.prisma.paymentMethod.findFirst({
            where: { name: { equals: name } },
        });

        if (existing) {
            throw new BadRequestException(`Payment method with name "${name}" already exists`);
        }

        return this.prisma.paymentMethod.create({
            data: { name, type },
        });
    }

    async getAllPaymentMethods() {
        return this.prisma.paymentMethod.findMany();
    }
}
