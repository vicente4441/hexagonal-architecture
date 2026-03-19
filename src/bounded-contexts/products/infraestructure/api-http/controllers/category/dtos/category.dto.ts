import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty()
  name: string;
}

export class UpdateDto {
  @IsString()
  @IsNotEmpty()
  name: string;
}
