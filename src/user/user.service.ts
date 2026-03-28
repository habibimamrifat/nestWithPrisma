import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserMultipleDto } from './dto/create-usere-multiple.dto';
import { PaginationService } from 'src/common/pagination/providers/pagination.service';
import { PaginationQueryDto } from 'src/common/pagination/pagination.dto';
import { Request } from 'express';
import { AuthService } from 'src/auth/auth.service';
import { HashingService } from 'src/auth/providers/hashing.service';

@Injectable()
export class UserService {
  constructor(
    @Inject(forwardRef(() => AuthService))
    private readonly authService: AuthService,
    private readonly prisma: PrismaService,
    private readonly paginationService: PaginationService,
    private readonly hashingService: HashingService,
  ) {}

  async create(createUser: CreateUserDto) {
    const { password, ...allData } = createUser;
    const hashedPassword = await this.hashingService.createHash(password);

    const updatedUser = { ...createUser, password: hashedPassword };

    const user = await this.prisma.user.create({
      data: updatedUser,
    });

    return {
      message: 'user created',
      status: 200,
      result: user,
    };
  }

  async createMany(createUserMany: CreateUserMultipleDto) {
    const result = await this.prisma.$transaction(async (tx) => {
      const users: Awaited<ReturnType<typeof tx.user.create>>[] = [];

      for (const user of createUserMany.user) {
        const created = await tx.user.create({ data: user });
        users.push(created);
      }

      return users; // ✅ IMPORTANT
    });

    return {
      message: 'user created successfully',
      data: result,
    };
  }

  async findAll(query: PaginationQueryDto, req: Request) {
    return this.paginationService.allQueryAndPaginated(
      this.prisma.user,
      query,
      req,
      {
        ignoreFields: ['page', 'limit', 'sortBy', 'sortOrder', 'lang'],
      },
    );
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUser: UpdateUserDto) {
    console.log(updateUser);
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
