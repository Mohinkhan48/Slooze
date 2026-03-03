import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RestaurantService {
  constructor(private prisma: PrismaService) { }

  async getRestaurants(country?: string) {
    return this.prisma.restaurant.findMany({
      where: country ? { country: country.toUpperCase() } : {},
    });
  }

  async getRestaurantsForUser(user?: { country: string }) {
    return this.prisma.restaurant.findMany({
      where: user?.country ? { country: user.country.toUpperCase() } : {},
    });
  }

  async createMenuItem(name: string, price: number, restaurantId: number) {
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { id: restaurantId },
    });

    if (!restaurant) {
      throw new NotFoundException(`Restaurant with ID ${restaurantId} not found`);
    }

    return this.prisma.menuItem.create({
      data: { name, price, restaurantId },
    });
  }

  async updateMenuItem(menuItemId: number, name?: string, price?: number) {
    const menuItem = await this.prisma.menuItem.findUnique({
      where: { id: menuItemId },
    });

    if (!menuItem) {
      throw new NotFoundException(`MenuItem with ID ${menuItemId} not found`);
    }

    return this.prisma.menuItem.update({
      where: { id: menuItemId },
      data: {
        ...(name && { name }),
        ...(price && { price }),
      },
    });
  }

  async deleteMenuItem(menuItemId: number) {
    const menuItem = await this.prisma.menuItem.findUnique({
      where: { id: menuItemId },
    });

    if (!menuItem) {
      throw new NotFoundException(`MenuItem with ID ${menuItemId} not found`);
    }

    return this.prisma.menuItem.delete({
      where: { id: menuItemId },
    });
  }

  async getRestaurantMenu(restaurantId: number) {
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { id: restaurantId },
    });

    if (!restaurant) {
      throw new NotFoundException(`Restaurant with ID ${restaurantId} not found`);
    }

    return this.prisma.menuItem.findMany({
      where: { restaurantId },
      orderBy: { name: 'asc' },
    });
  }

  async createRestaurant(name: string, country: string) {
    return this.prisma.restaurant.create({
      data: { name, country: country.toUpperCase() },
    });
  }

  async updateRestaurant(id: number, name?: string, country?: string) {
    return this.prisma.restaurant.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(country && { country: country.toUpperCase() }),
      },
    });
  }

  async deleteRestaurant(id: number) {
    // Delete related orders and menu items first or depend on CASCADE if configured
    // Since it's SQLite and we might not have CASCADE, let's do it safely
    await this.prisma.menuItem.deleteMany({ where: { restaurantId: id } });
    await this.prisma.order.deleteMany({ where: { restaurantId: id } });

    return this.prisma.restaurant.delete({
      where: { id },
    });
  }
}



