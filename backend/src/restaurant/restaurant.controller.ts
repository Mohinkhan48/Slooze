import { Controller, Get, Query } from '@nestjs/common';
import { RestaurantService } from './restaurant.service';

@Controller('restaurants')
export class RestaurantController {

  constructor(private restaurantService: RestaurantService) { }

  @Get()
  getRestaurants(@Query('country') country: string) {
    return this.restaurantService.getRestaurants(country);
  }
}
