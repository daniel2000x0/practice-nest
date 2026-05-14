import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class SendEmailDto {

  @ApiProperty({
    example: 'usuario@gmail.com',
    description: 'Correo electrónico del destinatario',
  })
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @ApiProperty({
    example: 'Factura electrónica',
    description: 'Asunto del correo',
  })
  @IsString()
  @IsNotEmpty()
  subject!: string;
}