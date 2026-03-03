import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { Order } from './order.model';
import { MenuItem } from '../../restaurant/models/menu-item.model';

@ObjectType()
export class OrderItem {
    @Field(() => Int)
    id: number;

    @Field(() => Int)
    orderId: number;

    @Field(() => Order)
    order: Order;

    @Field(() => Int)
    menuItemId: number;

    @Field(() => MenuItem)
    menuItem: MenuItem;

    @Field(() => Int)
    quantity: number;

    @Field(() => Float)
    subtotal: number;
}
