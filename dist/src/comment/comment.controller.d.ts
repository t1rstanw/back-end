import { CommentListResponseDto, CommentResponseDTO, CreateCommentRequestDto, UpdateCommentRequestDto } from './comment.dto';
import { CommentService } from './comment.service';
export declare class CommentController {
    private commentService;
    constructor(commentService: CommentService);
    getAllComments(): Promise<CommentListResponseDto>;
    createComment(createCommentDto: CreateCommentRequestDto): Promise<CommentResponseDTO>;
    getCommentById(id: number): Promise<CommentResponseDTO>;
    updateComment(id: number, updateCommentDto: UpdateCommentRequestDto): Promise<CommentResponseDTO>;
    deleteComment(id: number): Promise<void>;
}
