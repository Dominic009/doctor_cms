import { IsString, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateHeroSlideDto {
  @IsString()
  @IsNotEmpty()
  imageHero!: string;

  @IsString()
  @IsNotEmpty()
  titleHero!: string;

  @IsString()
  @IsOptional()
  briefDescription?: string;
}
