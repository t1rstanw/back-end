/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';
import {
  CreateAnimeRequestDto,
  UpdateAnimeRequestDto,
  AnimeListResponseDto,
  AnimeResponseDto,
} from './anime.dto';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';
import { eq } from 'drizzle-orm';
import { animes } from 'src/drizzle/schema';
@Injectable()
export class AnimeService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
  ) {}

  async getAll(): Promise<AnimeListResponseDto> {
    const items = await this.db.query.animes.findMany();
    return { items };
  }

  async getById(id: number): Promise<AnimeResponseDto> {
    const anime = await this.db.query.animes.findFirst({
      where: eq(animes.id, id),
      with: {
        comment: true,
      },
    });

    if (!anime) {
      throw new NotFoundException('No anime with this id exists');
    }

    return anime;
  }

  async create(anime: CreateAnimeRequestDto): Promise<AnimeResponseDto> {
    const [newanime] = await this.db
      .insert(animes)
      .values(anime)
      .$returningId();

    return this.getById(newanime.id);
  }

  async update(
    id: number,
    changes: UpdateAnimeRequestDto,
  ): Promise<AnimeResponseDto> {
    await this.db.update(animes).set(changes).where(eq(animes.id, id));
    return this.getById(id);
  }

  async delete(id: number): Promise<void> {
    const [result] = await this.db.delete(animes).where(eq(animes.id, id));
    if (result.affectedRows === 0) {
      throw new NotFoundException('No place with this id exists');
    }
  }
}
