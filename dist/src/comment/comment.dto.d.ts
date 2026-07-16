import { AnimeResponseDto } from 'src/anime/anime.dto';
import { PublicUserResponseDto } from 'src/user/user.dto';
export declare class CommentListResponseDto {
    items: CommentResponseDTO[];
}
export declare class CommentResponseDTO {
    user: PublicUserResponseDto | null;
    anime: AnimeResponseDto | null;
    commentText: string;
    datePosted: Date;
    id: number;
}
export declare class CreateCommentRequestDto {
    AnimeID: number;
    userId: number;
    commentText: string;
}
export declare class UpdateCommentRequestDto extends CreateCommentRequestDto {
}
