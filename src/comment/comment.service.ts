/* eslint-disable prettier/prettier */
import { NotFoundException } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from 'src/drizzle/drizzle.provider';
import { comments } from 'src/drizzle/schema';
import {
  CommentListResponseDto,
  CommentResponseDTO,
  CreateCommentRequestDto,
  UpdateCommentRequestDto,
} from './comment.dto';

export class CommentService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
  ) {}
  async getAll(): Promise<CommentListResponseDto> {
    const items = await this.db.query.comments.findMany({
      columns: {
        id: true,
        datePosted: true,
        commentText: true,
      },
      with: {
        user: true,
        anime: true,
      },
    });
    return { items };
  }

  async getById(id: number): Promise<CommentResponseDTO> {
    const comment = await this.db.query.comments.findFirst({
      columns: {
        id: true,
        commentText: true,
        datePosted: true,
      },
      where: eq(comments.id, id),
      with: {
        anime: true,
        user: true,
      },
    });

    if (!comment) {
      throw new NotFoundException(`No comment with this id exists`);
    }
    return comment;
  }

  async create(dto: CreateCommentRequestDto): Promise<CommentResponseDTO> {
    const [newCom] = await this.db
      .insert(comments)
      .values({
        commentText: dto.commentText,
        userId: dto.userId,
        AnimeID: dto.AnimeID,
      })
      .$returningId();

    return this.getById(newCom.id);
  }

  async updateById(
    id: number,
    { commentText, AnimeID, userId }: UpdateCommentRequestDto,
  ): Promise<CommentResponseDTO> {
    await this.db
      .update(comments)
      .set({
        commentText,
        AnimeID,
      })
      .where((eq(comments.id, id), eq(comments.userId, userId)));

    return this.getById(id);
  }

  async deleteById(id: number): Promise<void> {
    const [result] = await this.db.delete(comments).where(eq(comments.id, id));

    if (result.affectedRows === 0) {
      throw new NotFoundException('No comments with this id exists');
    }
  }
}
