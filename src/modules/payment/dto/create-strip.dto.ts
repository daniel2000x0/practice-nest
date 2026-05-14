import { ApiProperty } from '@nestjs/swagger';

import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateStripeCustomerDto {

  @ApiProperty({
    example: 'customer@gmail.com',
    description: 'Customer email address',
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    example: 'Daniel Castro',
    description: 'Customer full name',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  name!: string;
}