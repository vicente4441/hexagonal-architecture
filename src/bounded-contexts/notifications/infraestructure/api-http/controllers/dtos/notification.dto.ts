import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class CreateDto {
  @IsString()
  @IsNotEmpty()
  type: string;

  @IsString()
  @IsNotEmpty()
  transmitterId: string;

  @IsString()
  @IsNotEmpty()
  receptorId: string;

  @IsString()
  @IsNotEmpty()
  orderId: string;

  @IsString()
  @IsNotEmpty()
  productId: string;
}

export class UpdateDto {
  @IsBoolean()
  @IsNotEmpty()
  read: boolean;
}
