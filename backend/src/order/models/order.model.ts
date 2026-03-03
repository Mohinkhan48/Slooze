import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { User } from '../../auth/models/user.model';
import { Restaurant } from '../../restaurant/models/restaurant.model';
import { OrderItem } from './order-item.model';

@ObjectType()
export class Order {
    @Field(() => Int)
    id: number;

    @Field()
    status: string;

    @Field(() => Float)
    amount: number;

    @Field(() => Int)
    userId: number;

    @Field(() => User)
    user: User;

    @Field(() => Int)
    restaurantId: number;

    @Field(() => Restaurant)
    restaurant: Restaurant;

    @Field(() => [OrderItem])
    items: OrderItem[];

    @Field()
    createdAt: Date;
}

