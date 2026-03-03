import { InputType, Field, Int, Float } from '@nestjs/graphql';

@InputType()
export class CreateMenuItemInput {
    @Field()
    name: string;

    @Field(() => Float)
    price: number;

    @Field(() => Int)
    restaurantId: number;
}
