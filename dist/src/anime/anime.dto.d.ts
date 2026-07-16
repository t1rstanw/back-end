export declare class CreateAnimeRequestDto {
    title: string;
    studio: string;
    rating: number;
}
export declare class UpdateAnimeRequestDto extends CreateAnimeRequestDto {
}
export declare class AnimeResponseDto extends CreateAnimeRequestDto {
    id: number;
}
export declare class AnimeListResponseDto {
    items: AnimeResponseDto[];
}
