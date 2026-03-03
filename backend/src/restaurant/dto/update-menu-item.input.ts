import { InputType, Field, Int, Float } from '@nestjs/graphql';

@InputType()
export class UpdateMenuItemInput {
    @Field(() => Int)
    menuItemId: number;

    @Field({ nullable: true })
    name?: string;

    @Field(() => Float, { nullable: true })
    price?: number;
}
