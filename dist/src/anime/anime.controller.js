"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimeController = void 0;
const common_1 = require("@nestjs/common");
const anime_service_1 = require("./anime.service");
const anime_dto_1 = require("./anime.dto");
let AnimeController = class AnimeController {
    animeService;
    constructor(animeService) {
        this.animeService = animeService;
    }
    async getAllAnime() {
        return this.animeService.getAll();
    }
    async getAnimeByParam(id) {
        console.log(typeof id);
        return this.animeService.getById(id);
    }
    async createAnime(createAnimeDTO) {
        console.log(createAnimeDTO instanceof anime_dto_1.CreateAnimeRequestDto);
        return this.animeService.create(createAnimeDTO);
    }
    async updateAnime(id, updateAnimeDto) {
        return this.animeService.update(id, updateAnimeDto);
    }
    deleteanime(id) {
        return this.animeService.delete(id);
    }
};
exports.AnimeController = AnimeController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "getAllAnime", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "getAnimeByParam", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [anime_dto_1.CreateAnimeRequestDto]),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "createAnime", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, anime_dto_1.UpdateAnimeRequestDto]),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "updateAnime", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AnimeController.prototype, "deleteanime", null);
exports.AnimeController = AnimeController = __decorate([
    (0, common_1.Controller)('anime'),
    __metadata("design:paramtypes", [anime_service_1.AnimeService])
], AnimeController);
//# sourceMappingURL=anime.controller.js.map