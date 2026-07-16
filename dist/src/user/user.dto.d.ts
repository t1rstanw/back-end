export declare class PublicUserResponseDto {
    id: number;
    name: string;
}
export declare class PublicUserListResponseDto {
    items: PublicUserResponseDto[];
}
export declare class CreateUserRequestDTO {
    name: string;
}
export declare class UpdateUserRequestDTO extends CreateUserRequestDTO {
}
