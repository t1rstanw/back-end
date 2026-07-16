"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCommentRequestDto = exports.CreateCommentRequestDto = exports.CommentResponseDTO = exports.CommentListResponseDto = void 0;
class CommentListResponseDto {
    items;
}
exports.CommentListResponseDto = CommentListResponseDto;
class CommentResponseDTO {
    user;
    anime;
    commentText;
    datePosted;
    id;
}
exports.CommentResponseDTO = CommentResponseDTO;
class CreateCommentRequestDto {
    AnimeID;
    userId;
    commentText;
}
exports.CreateCommentRequestDto = CreateCommentRequestDto;
class UpdateCommentRequestDto extends CreateCommentRequestDto {
}
exports.UpdateCommentRequestDto = UpdateCommentRequestDto;
//# sourceMappingURL=comment.dto.js.map