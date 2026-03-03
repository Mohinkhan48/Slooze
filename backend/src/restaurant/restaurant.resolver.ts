import { Resolver, Query, Mutation, Args, Context, Int } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { Restaurant } from './models/restaurant.model';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

import { MenuItem } from './models/menu-item.model';
import { CreateMenuItemInput } from './dto/create-menu-item.input';
import { UpdateMenuItemInput } from './dto/update-menu-item.input';
import { CreateRestaurantInput } from './dto/create-restaurant.input';
import { UpdateRestaurantInput } from './dto/update-restaurant.input';

@Resolver(() => Restaurant)
export class RestaurantResolver {
    constructor(private readonly restaurantService: RestaurantService) { }

    @Query(() => [Restaurant])
    async restaurants(@Context() context) {
        const user = context.req.user;
        // Enforce ReBAC: Filter by user's country
        return this.restaurantService.getRestaurantsForUser(user);
    }

    @Mutation(() => MenuItem)
    @Roles('ADMIN')
    @UseGuards(RolesGuard)
    async createMenuItem(
        @Args('input') input: CreateMenuItemInput,
    ) {
        return this.restaurantService.createMenuItem(input.name, input.price, input.restaurantId);
    }

    @Mutation(() => MenuItem)
    @Roles('ADMIN')
    @UseGuards(RolesGuard)
    async updateMenuItem(
        @Args('input') input: UpdateMenuItemInput,
    ) {
        return this.restaurantService.updateMenuItem(input.menuItemId, input.name, input.price);
    }

    @Mutation(() => MenuItem)
    @Roles('ADMIN')
    @UseGuards(RolesGuard)
    async deleteMenuItem(
        @Args('menuItemId', { type: () => Int }) menuItemId: number,
    ) {
        return this.restaurantService.deleteMenuItem(menuItemId);
    }

    @Mutation(() => Restaurant)
    @Roles('ADMIN')
    @UseGuards(RolesGuard)
    async createRestaurant(
        @Args('input') input: CreateRestaurantInput,
    ) {
        return this.restaurantService.createRestaurant(input.name, input.country);
    }

    @Mutation(() => Restaurant)
    @Roles('ADMIN')
    @UseGuards(RolesGuard)
    async updateRestaurant(
        @Args('input') input: UpdateRestaurantInput,
    ) {
        return this.restaurantService.updateRestaurant(input.id, input.name, input.country);
    }

    @Mutation(() => Restaurant)
    @Roles('ADMIN')
    @UseGuards(RolesGuard)
    async deleteRestaurant(
        @Args('id', { type: () => Int }) id: number,
    ) {
        return this.restaurantService.deleteRestaurant(id);
    }

    @Query(() => [MenuItem])
    async restaurantMenu(
        @Args('restaurantId', { type: () => Int }) restaurantId: number,
    ) {
        return this.restaurantService.getRestaurantMenu(restaurantId);
    }
}


