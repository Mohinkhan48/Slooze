import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreatePaymentMethodInput {
    @Field()
    name: string;

    @Field()
    type: string;
}
