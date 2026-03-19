import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateDto {
  @IsString()
  @IsNotEmpty()
  receptorId: string;

  @IsString()
  @IsNotEmpty()
  orderId: string;

  @IsInt()
  @IsNotEmpty()
  rating: number;

  @IsString()
  @IsNotEmpty()
  comment: string;
}

export class UpdateDto {
  @IsString()
  @IsNotEmpty()
  comment: string;
}
