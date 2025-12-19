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
import { AnimeService } from './anime.service';
import {
  AnimeListResponseDto,
  AnimeResponseDto,
  CreateAnimeRequestDto,
  UpdateAnimeRequestDto,
} from './anime.dto';
@Controller('anime')
export class AnimeController {
  constructor(private readonly animeService: AnimeService) {}
  @Get()
  async getAllAnime(): Promise<AnimeListResponseDto> {
    return this.animeService.getAll();
  }

  @Get(':id')
  async getAnimeByParam(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<AnimeResponseDto> {
    console.log(typeof id);
    return this.animeService.getById(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createAnime(
    @Body() createAnimeDTO: CreateAnimeRequestDto,
  ): Promise<AnimeResponseDto> {
    console.log(createAnimeDTO instanceof CreateAnimeRequestDto);
    return this.animeService.create(createAnimeDTO);
  }
  @Put(':id')
  async updateAnime(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateAnimeDto: UpdateAnimeRequestDto,
  ): Promise<AnimeResponseDto> {
    return this.animeService.update(id, updateAnimeDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteanime(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.animeService.delete(id);
  }
}
