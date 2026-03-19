import { IsNotEmpty, IsString } from 'class-validator';

export class CreateDto {
  @IsString()
  @IsNotEmpty()
  productId: string;
}

export class DeleteDto {
  @IsString()
  @IsNotEmpty()
  productId: string;
}
