import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { Restaurant } from './restaurant.model';

@ObjectType()
export class MenuItem {
    @Field(() => Int)
    id: number;

    @Field()
    name: string;

    @Field(() => Float)
    price: number;

    @Field(() => Int)
    restaurantId: number;

    @Field(() => Restaurant)
    restaurant: Restaurant;
}
