import { IsNotEmpty, IsString } from 'class-validator';

export class CreateDto {
  @IsString()
  @IsNotEmpty()
  productId: string;

  @IsString()
  @IsNotEmpty()
  receptorId: string;
}

export class UpdateDto {
  @IsString()
  @IsNotEmpty()
  status: string;
}
