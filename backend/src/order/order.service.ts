import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrderService {
    constructor(private prisma: PrismaService) { }

    async createOrder(userId: number, restaurantId: number, amount: number) {
        // Fetch user to get their country
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
        });

        if (!user) {
            throw new NotFoundException(`User with ID ${userId} not found`);
        }

        // Fetch restaurant
        const restaurant = await this.prisma.restaurant.findUnique({
            where: { id: restaurantId },
        });

        if (!restaurant) {
            throw new NotFoundException(`Restaurant with ID ${restaurantId} not found`);
        }

        // ReBAC: User can only order from a restaurant in their own country
        if (user.country !== restaurant.country) {
            throw new ForbiddenException(
                `Standard User in ${user.country} cannot order from a restaurant in ${restaurant.country}`,
            );
        }

        return this.prisma.order.create({
            data: {
                userId,
                restaurantId,
                amount,
                status: 'PENDING',
            },
            include: {
                user: true,
                restaurant: true,
            },
        });
    }

    async getOrdersByUser(userId: number) {
        return this.prisma.order.findMany({
            where: { userId },
            include: {
                restaurant: true,
            },
        });
    }

    async getOrderById(orderId: number, currentUser: any) {
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: {
                user: true,
                restaurant: true,
                items: {
                    include: { menuItem: true },
                },
            },
        });

        if (!order) {
            throw new NotFoundException(`Order with ID ${orderId} not found`);
        }

        // ReBAC: User can only view orders from their own country
        if (currentUser.country !== order.restaurant.country) {
            throw new ForbiddenException('Access Denied: Cross-country order access is restricted');
        }

        return order;
    }


    async cancelOrder(orderId: number, currentUser: any) {
        // Fetch order with user and restaurant details
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: {
                user: true,
                restaurant: true
            },
        });

        if (!order) {
            throw new NotFoundException(`Order with ID ${orderId} not found`);
        }

        // Business Logic: Order must not be already CANCELLED
        if (order.status === 'CANCELLED') {
            throw new BadRequestException(`Order with ID ${orderId} is already CANCELLED`);
        }

        // ReBAC: User can only cancel orders from their own country
        if (currentUser.role !== 'ADMIN' && currentUser.country !== order.restaurant.country) {
            throw new ForbiddenException('Access Denied: Cross-country order cancellation is restricted');
        }

        // Ownership: Member can only cancel their own orders
        if (currentUser.role === 'MEMBER' && order.userId !== currentUser.id) {
            throw new ForbiddenException('Access Denied: You can only cancel your own orders');
        }

        return this.prisma.order.update({
            where: { id: orderId },
            data: { status: 'CANCELLED' },
            include: {
                user: true,
                restaurant: true,
            },
        });
    }

    async addItemToOrder(orderId: number, menuItemId: number, quantity: number, currentUser: any) {
        // Fetch order with user and restaurant details
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: { user: true },
        });

        if (!order) {
            throw new NotFoundException(`Order with ID ${orderId} not found`);
        }

        // Business Logic: Order must not be CANCELLED or COMPLETED
        if (order.status === 'CANCELLED') {
            throw new BadRequestException(`Order with ID ${orderId} is CANCELLED and cannot be modified`);
        }
        if (order.status === 'COMPLETED') {
            throw new BadRequestException(`Order with ID ${orderId} is already COMPLETED`);
        }

        // ReBAC: User can only add items to orders from their own country
        const user = await this.prisma.user.findUnique({ where: { id: order.userId } });
        if (currentUser.country !== user?.country) {
            throw new ForbiddenException('Access Denied: User/Order country mismatch');
        }

        // Fetch MenuItem
        const menuItem = await this.prisma.menuItem.findUnique({
            where: { id: menuItemId },
        });

        if (!menuItem) {
            throw new NotFoundException(`MenuItem with ID ${menuItemId} not found`);
        }

        // Integrity: MenuItem must belong to the same restaurant as the order
        if (menuItem.restaurantId !== order.restaurantId) {
            throw new BadRequestException(
                `MenuItem ${menuItemId} does not belong to Restaurant ${order.restaurantId}`,
            );
        }

        // Create OrderItem
        const subtotal = menuItem.price * quantity;
        await this.prisma.orderItem.create({
            data: {
                orderId,
                menuItemId,
                quantity,
                subtotal,
            },
        });

        // Recalculate and update order total
        const allItems = await this.prisma.orderItem.findMany({
            where: { orderId },
        });

        const newTotal = allItems.reduce((sum, item) => sum + item.subtotal, 0);

        return this.prisma.order.update({
            where: { id: orderId },
            data: { amount: newTotal },
            include: {
                items: {
                    include: { menuItem: true },
                },
                user: true,
                restaurant: true,
            },
        });
    }

    async updateItemQuantity(orderItemId: number, quantity: number, currentUser: any) {
        if (quantity <= 0) {
            throw new BadRequestException('Quantity must be greater than 0');
        }

        // Fetch OrderItem with Order and MenuItem details
        const orderItem = await this.prisma.orderItem.findUnique({
            where: { id: orderItemId },
            include: {
                order: { include: { user: true } },
                menuItem: true,
            },
        });

        if (!orderItem) {
            throw new NotFoundException(`OrderItem with ID ${orderItemId} not found`);
        }

        const order = orderItem.order;

        // ReBAC: Order must belong to user's country
        if (currentUser.country !== order.user.country) {
            throw new ForbiddenException('Access Denied: User/Order country mismatch');
        }

        // Recalculate subtotal
        const newSubtotal = orderItem.menuItem.price * quantity;

        // Update OrderItem
        await this.prisma.orderItem.update({
            where: { id: orderItemId },
            data: { quantity, subtotal: newSubtotal },
        });

        // Recalculate and update order total
        const allItems = await this.prisma.orderItem.findMany({
            where: { orderId: order.id },
        });

        const newTotal = allItems.reduce((sum, item) => sum + item.subtotal, 0);

        return this.prisma.order.update({
            where: { id: order.id },
            data: { amount: newTotal },
            include: {
                items: {
                    include: { menuItem: true },
                },
                user: true,
                restaurant: true,
            },
        });
    }

    async removeItemFromOrder(orderItemId: number, currentUser: any) {
        // Fetch OrderItem with Order details
        const orderItem = await this.prisma.orderItem.findUnique({
            where: { id: orderItemId },
            include: {
                order: { include: { user: true } },
            },
        });

        if (!orderItem) {
            throw new NotFoundException(`OrderItem with ID ${orderItemId} not found`);
        }

        const order = orderItem.order;

        // ReBAC: Order must belong to user's country
        if (currentUser.country !== order.user.country) {
            throw new ForbiddenException('Access Denied: User/Order country mismatch');
        }

        // Delete the OrderItem
        await this.prisma.orderItem.delete({
            where: { id: orderItemId },
        });

        // Recalculate and update order total
        const allItems = await this.prisma.orderItem.findMany({
            where: { orderId: order.id },
        });

        const newTotal = allItems.reduce((sum, item) => sum + item.subtotal, 0);

        return this.prisma.order.update({
            where: { id: order.id },
            data: { amount: newTotal },
            include: {
                items: {
                    include: { menuItem: true },
                },
                user: true,
                restaurant: true,
            },
        });
    }

    async checkout(orderId: number, currentUser: any) {
        // Fetch order with user details
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: { user: true },
        });

        if (!order) {
            throw new NotFoundException(`Order with ID ${orderId} not found`);
        }

        // Business Logic: Order must not be CANCELLED
        if (order.status === 'CANCELLED') {
            throw new BadRequestException(`Order with ID ${orderId} is CANCELLED and cannot be completed`);
        }

        // Business Logic: Order must not already be COMPLETED
        if (order.status === 'COMPLETED') {
            throw new BadRequestException(`Order with ID ${orderId} is already COMPLETED`);
        }

        // ReBAC: Country check
        if (currentUser.country !== order.user.country) {
            throw new ForbiddenException('Access Denied: User/Order country mismatch');
        }

        const restaurant = await this.prisma.restaurant.findUnique({ where: { id: order.restaurantId } });
        if (currentUser.country !== restaurant?.country) {
            throw new ForbiddenException(`Access Denied: User in ${currentUser.country} cannot checkout order for restaurant in ${restaurant?.country}`);
        }

        return this.prisma.order.update({
            where: { id: orderId },
            data: { status: 'COMPLETED' },
            include: {
                user: true,
                restaurant: true,
            },
        });
    }

    async getAllOrders() {
        return this.prisma.order.findMany({
            include: {
                user: true,
                restaurant: true,
                items: {
                    include: { menuItem: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
}


