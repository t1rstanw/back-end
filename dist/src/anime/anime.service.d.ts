import { CreateAnimeRequestDto, UpdateAnimeRequestDto, AnimeListResponseDto, AnimeResponseDto } from './anime.dto';
import { type DatabaseProvider } from '../drizzle/drizzle.provider';
export declare class AnimeService {
    private readonly db;
    constructor(db: DatabaseProvider);
    getAll(): Promise<AnimeListResponseDto>;
    getById(id: number): Promise<AnimeResponseDto>;
    create(anime: CreateAnimeRequestDto): Promise<AnimeResponseDto>;
    update(id: number, changes: UpdateAnimeRequestDto): Promise<AnimeResponseDto>;
    delete(id: number): Promise<void>;
}
