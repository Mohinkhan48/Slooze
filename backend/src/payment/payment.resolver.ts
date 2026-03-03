import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentMethod } from './models/payment-method.model';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CreatePaymentMethodInput } from './dto/create-payment-method.input';


@Resolver(() => PaymentMethod)
export class PaymentResolver {
    constructor(private readonly paymentService: PaymentService) { }

    @Query(() => [PaymentMethod])
    async paymentMethods() {
        return this.paymentService.getAllPaymentMethods();
    }

    @Mutation(() => PaymentMethod)
    @Roles('ADMIN')
    @UseGuards(RolesGuard)
    async addPaymentMethod(
        @Args('input') input: CreatePaymentMethodInput,
    ) {
        return this.paymentService.createPaymentMethod(input.name, input.type);
    }
}
