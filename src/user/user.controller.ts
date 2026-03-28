import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { CreateUserMultipleDto } from './dto/create-usere-multiple.dto';
import { UserQueryDto } from './dto/getUser.dto';
import type { Request } from 'express';
import { JwtTokenGuardGuard } from 'src/auth/guard/jwt-token-guard/jwt-token-guard.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('/crateUser')
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Post('/createMany')
  createMany(@Body() users: CreateUserMultipleDto) {
    return this.userService.createMany(users);
  }

  @ApiBearerAuth('access-token') // 👈 MUST MATCH
  @Get('/allUser')
  @UseGuards(JwtTokenGuardGuard)
  @ApiQuery({
    name: 'lang',
    required: false,
    example: 'ko',
    description: 'Language code (e.g., en, ko)',
  })
  async findAll(@Query() query: UserQueryDto, @Req() req: Request) {
    const allUsers = await this.userService.findAll(query, req);

    return {
      message: 'LOGIN_SUCCESS',
      data: allUsers,
    };
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }
}
