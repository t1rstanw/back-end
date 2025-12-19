/* eslint-disable prettier/prettier */

import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsInt,
  Max,
  Min,
} from 'class-validator';

export class CreateAnimeRequestDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title: string;
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  studio: string;
  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;
}
export class UpdateAnimeRequestDto extends CreateAnimeRequestDto {}
export class AnimeResponseDto extends CreateAnimeRequestDto {
  id: number;
}
export class AnimeListResponseDto {
  items: AnimeResponseDto[];
}
