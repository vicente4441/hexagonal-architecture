import { Exclude } from 'class-transformer';

export class CategoryResponseDto {
  @Exclude()
  id: string;

  @Exclude()
  name: string;
}
