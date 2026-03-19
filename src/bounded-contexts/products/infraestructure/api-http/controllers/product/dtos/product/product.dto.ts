import { IsNotEmpty, IsNumberString, IsString } from 'class-validator';

export class createDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumberString()
  @IsNotEmpty()
  price: string;

  @IsString()
  @IsNotEmpty()
  categoryId: string;

  @IsString()
  @IsNotEmpty()
  listingType: string;
}

export class UpdateDetailsDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumberString()
  @IsNotEmpty()
  price: string;

  @IsString()
  @IsNotEmpty()
  categoryId: string;
}

export class UpdateStatusDto {
  @IsString()
  @IsNotEmpty()
  status: string;
}
