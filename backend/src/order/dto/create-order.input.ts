import { InputType, Field, Int, Float } from '@nestjs/graphql';

@InputType()
export class CreateOrderInput {
    @Field(() => Int)
    restaurantId: number;

    @Field(() => Float)
    amount: number;
}
