/* eslint-disable prettier/prettier */
import { eq } from 'drizzle-orm';
import { plainToInstance } from 'class-transformer';
import {
  CreateUserRequestDTO,
  PublicUserListResponseDto,
  PublicUserResponseDto,
  UpdateUserRequestDTO,
} from './user.dto';
import {
  InjectDrizzle,
  type DatabaseProvider,
} from 'src/drizzle/drizzle.provider';
import { users } from 'src/drizzle/schema';
import { NotFoundException } from '@nestjs/common';

export class UserService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
  ) {}
  async getAll(): Promise<PublicUserListResponseDto> {
    const usersList = await this.db.query.users.findMany();
    const items = usersList.map((user) =>
      plainToInstance(PublicUserResponseDto, user),
    );
    return { items };
  }

  async getById(id: number): Promise<PublicUserResponseDto> {
    const user = await this.db.query.users.findFirst({
      columns: {
        id: true,
        name: true,
      },
      where: eq(users.id, id),
      with: {
        comment: true,
      },
    });
    if (!user) {
      throw new NotFoundException(`No user with this id exists`);
    }
    return plainToInstance(PublicUserResponseDto, user);
  }

  async create(dto: CreateUserRequestDTO): Promise<PublicUserResponseDto> {
    const [newUser] = await this.db
      .insert(users)
      .values({
        ...dto,
      })
      .$returningId();

    return this.getById(newUser.id);
  }

  async updateById(
    id: number,
    changes: UpdateUserRequestDTO,
  ): Promise<PublicUserResponseDto> {
    const [result] = await this.db
      .update(users)
      .set(changes)
      .where(eq(users.id, id));

    if (result.affectedRows === 0) {
      throw new NotFoundException('No user with this id exists');
    }

    return this.getById(id);
  }

  async deleteById(id: number): Promise<void> {
    const [result] = await this.db.delete(users).where(eq(users.id, id));

    if (result.affectedRows === 0) {
      throw new NotFoundException('No transaction with this id exists');
    }
  }
}
