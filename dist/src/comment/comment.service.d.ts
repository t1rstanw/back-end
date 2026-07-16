import { type DatabaseProvider } from 'src/drizzle/drizzle.provider';
import { CommentListResponseDto, CommentResponseDTO, CreateCommentRequestDto, UpdateCommentRequestDto } from './comment.dto';
export declare class CommentService {
    private readonly db;
    constructor(db: DatabaseProvider);
    getAll(): Promise<CommentListResponseDto>;
    getById(id: number): Promise<CommentResponseDTO>;
    create(dto: CreateCommentRequestDto): Promise<CommentResponseDTO>;
    updateById(id: number, { commentText, AnimeID, userId }: UpdateCommentRequestDto): Promise<CommentResponseDTO>;
    deleteById(id: number): Promise<void>;
}
