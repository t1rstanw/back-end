import { AnimeService } from './anime.service';
import { AnimeListResponseDto, AnimeResponseDto, CreateAnimeRequestDto, UpdateAnimeRequestDto } from './anime.dto';
export declare class AnimeController {
    private readonly animeService;
    constructor(animeService: AnimeService);
    getAllAnime(): Promise<AnimeListResponseDto>;
    getAnimeByParam(id: number): Promise<AnimeResponseDto>;
    createAnime(createAnimeDTO: CreateAnimeRequestDto): Promise<AnimeResponseDto>;
    updateAnime(id: number, updateAnimeDto: UpdateAnimeRequestDto): Promise<AnimeResponseDto>;
    deleteanime(id: number): Promise<void>;
}
