import { Resolver, Query, Mutation, Args, Int, Context } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { OrderService } from './order.service';
import { Order } from './models/order.model';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CreateOrderInput } from './dto/create-order.input';
import { AddOrderItemInput } from './dto/add-order-item.input';
import { UpdateOrderItemInput } from './dto/update-order-item.input';

@Resolver(() => Order)
export class OrderResolver {
    constructor(private readonly orderService: OrderService) { }

    @Query(() => [Order])
    @Roles('ADMIN', 'MANAGER', 'MEMBER')
    @UseGuards(RolesGuard)
    async myOrders(@Context() context) {
        const user = context.req.user;
        return this.orderService.getOrdersByUser(user.id);
    }

    @Query(() => Order, { nullable: true })
    async order(
        @Args('id', { type: () => Int }) id: number,
        @Context() context,
    ) {
        const user = context.req.user || { id: 10, role: 'MEMBER', country: 'INDIA' }; // Fallback to Guest
        return this.orderService.getOrderById(id, user);
    }


    @Mutation(() => Order)
    async createOrder(
        @Args('input') input: CreateOrderInput,
        @Context() context,
    ) {
        const user = context.req.user;
        const userId = user ? user.id : 10; // Fallback to Guest user (seeded with ID 10)
        return this.orderService.createOrder(userId, input.restaurantId, input.amount);
    }

    @Mutation(() => Order)
    @Roles('ADMIN', 'MANAGER', 'MEMBER')
    @UseGuards(RolesGuard)
    async cancelOrder(
        @Args('orderId', { type: () => Int }) orderId: number,
        @Context() context,
    ) {
        const user = context.req.user;
        return this.orderService.cancelOrder(orderId, user);
    }

    @Mutation(() => Order)
    @Roles('ADMIN', 'MANAGER')
    @UseGuards(RolesGuard)
    async checkoutOrder(
        @Args('orderId', { type: () => Int }) orderId: number,
        @Context() context,
    ) {
        const user = context.req.user || { id: 10, role: 'MEMBER', country: 'INDIA' }; // Fallback to Guest
        return this.orderService.checkout(orderId, user);
    }

    @Mutation(() => Order)
    async addItemToOrder(
        @Args('input') input: AddOrderItemInput,
        @Context() context,
    ) {
        const user = context.req.user || { id: 10, role: 'MEMBER', country: 'INDIA' }; // Fallback to Guest user
        return this.orderService.addItemToOrder(
            input.orderId,
            input.menuItemId,
            input.quantity,
            user,
        );
    }

    @Mutation(() => Order)
    async updateItemQuantity(
        @Args('input') input: UpdateOrderItemInput,
        @Context() context,
    ) {
        const user = context.req.user || { id: 10, role: 'MEMBER', country: 'INDIA' }; // Fallback to Guest
        return this.orderService.updateItemQuantity(
            input.orderItemId,
            input.quantity,
            user,
        );
    }

    @Mutation(() => Order)
    async removeItemFromOrder(
        @Args('orderItemId', { type: () => Int }) orderItemId: number,
        @Context() context,
    ) {
        const user = context.req.user || { id: 10, role: 'MEMBER', country: 'INDIA' }; // Fallback to Guest
        return this.orderService.removeItemFromOrder(orderItemId, user);
    }

    @Query(() => [Order])
    @Roles('ADMIN')
    @UseGuards(RolesGuard)
    async allOrders() {
        return this.orderService.getAllOrders();
    }
}



