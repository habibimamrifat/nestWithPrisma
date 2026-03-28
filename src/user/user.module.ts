import { forwardRef, Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { AuthModule } from 'src/auth/auth.module';
import { JwtModule } from '@nestjs/jwt';
import { jwtConfig } from 'src/config/jwt.config';
import { ConfigModule } from '@nestjs/config';
import { HashingService } from 'src/auth/providers/hashing.service';
import { BcryptService } from 'src/auth/providers/bcrypt.service';

@Module({
  imports: [
    PrismaModule,
    forwardRef(() => AuthModule),
    ConfigModule.forFeature(jwtConfig),
    JwtModule.registerAsync(jwtConfig.asProvider()),
  ],
  controllers: [UserController],
  providers: [
    UserService,
    {
      provide: HashingService,
      useClass: BcryptService,
    },
  ],
  exports: [UserService],
})
export class UserModule {}
