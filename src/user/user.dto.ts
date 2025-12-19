/* eslint-disable prettier/prettier */
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class PublicUserResponseDto {
  id: number;
  name: string;
}
export class PublicUserListResponseDto {
  items: PublicUserResponseDto[];
}
export class CreateUserRequestDTO {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;
}
export class UpdateUserRequestDTO extends CreateUserRequestDTO {}
