import { CreateUserRequestDTO, PublicUserListResponseDto, PublicUserResponseDto, UpdateUserRequestDTO } from './user.dto';
import { type DatabaseProvider } from 'src/drizzle/drizzle.provider';
export declare class UserService {
    private readonly db;
    constructor(db: DatabaseProvider);
    getAll(): Promise<PublicUserListResponseDto>;
    getById(id: number): Promise<PublicUserResponseDto>;
    create(dto: CreateUserRequestDTO): Promise<PublicUserResponseDto>;
    updateById(id: number, changes: UpdateUserRequestDTO): Promise<PublicUserResponseDto>;
    deleteById(id: number): Promise<void>;
}
