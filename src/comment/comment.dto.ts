/* eslint-disable prettier/prettier */
import { AnimeResponseDto } from 'src/anime/anime.dto';
import { PublicUserResponseDto } from 'src/user/user.dto';

export class CommentListResponseDto {
  items: CommentResponseDTO[];
}
export class CommentResponseDTO {
  user: PublicUserResponseDto | null;
  anime: AnimeResponseDto | null;
  //userId: number;
  //AnimeID: number;
  commentText: string;
  datePosted: Date;
  id: number;
}
export class CreateCommentRequestDto {
  AnimeID: number;
  userId: number;
  commentText: string;
}

export class UpdateCommentRequestDto extends CreateCommentRequestDto {}
