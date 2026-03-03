import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class UpdateOrderItemInput {
    @Field(() => Int)
    orderItemId: number;

    @Field(() => Int)
    quantity: number;
}
