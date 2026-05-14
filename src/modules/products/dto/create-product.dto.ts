import { IsArray, IsInt, IsNumber, IsOptional, IsString, Min } from "class-validator";

export class CreateProductDto {
     @IsString()
  sku!: string;

  @IsString()
  name!: string;

  @IsNumber()
  @Min(0)
  price!: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  discount?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  quantity?: number;

  @IsInt()
  manufacture_id!: number;

  @IsInt()
  category_id!: number;

  @IsInt()
  user_id!: number;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsArray()
  images?: string[];

  @IsOptional()
  @IsArray()
  color_ids?: number[];

  @IsOptional()
  @IsArray()
  size_ids?: number[];
}
