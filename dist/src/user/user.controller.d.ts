import { CreateUserRequestDTO, PublicUserListResponseDto, PublicUserResponseDto, UpdateUserRequestDTO } from './user.dto';
import { UserService } from './user.service';
export declare class UserController {
    private userService;
    constructor(userService: UserService);
    getAllUsers(): Promise<PublicUserListResponseDto>;
    getUserById(id: number): Promise<PublicUserResponseDto>;
    createUser(createUserDto: CreateUserRequestDTO): Promise<PublicUserResponseDto>;
    deleteUser(id: number): Promise<void>;
    updateUser(id: number, updateUserDto: UpdateUserRequestDTO): Promise<PublicUserResponseDto>;
}
