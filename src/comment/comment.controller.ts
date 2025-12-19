/* eslint-disable prettier/prettier */

import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import {
  CommentListResponseDto,
  CommentResponseDTO,
  CreateCommentRequestDto,
  UpdateCommentRequestDto,
} from './comment.dto';

import { CommentService } from './comment.service';

@Controller('comment')
export class CommentController {
  constructor(private commentService: CommentService) {}
  @Get()
  async getAllComments(): Promise<CommentListResponseDto> {
    return this.commentService.getAll();
  }
  @Post()
  async createComment(
    @Body() createCommentDto: CreateCommentRequestDto,
  ): Promise<CommentResponseDTO> {
    return this.commentService.create(createCommentDto);
  }

  @Get(':id')
  async getCommentById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<CommentResponseDTO> {
    return this.commentService.getById(id);
  }

  @Put(':id')
  async updateComment(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCommentDto: UpdateCommentRequestDto,
  ): Promise<CommentResponseDTO> {
    return this.commentService.updateById(id, updateCommentDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteComment(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.commentService.deleteById(id);
  }
}
