// import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';
// import { UserModule } from './user/user.module';
// import { PrismaModule } from './prisma/prisma.module';

// @Module({
//   imports: [UserModule, PrismaModule],
//   controllers: [AppController],
//   providers: [AppService],
// })
// export class AppModule {}

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { PrismaModule } from './prisma/prisma.module';

// ✅ import i18n
import { I18nModule, HeaderResolver, QueryResolver } from 'nestjs-i18n';
import * as path from 'path';
import { ConfigModule } from '@nestjs/config';
import { PaginationModule } from './common/pagination/pagination.module';
import { AuthModule } from './auth/auth.module';
import { jwtConfig } from './config/jwt.config';
import { JwtModule } from '@nestjs/jwt';
import { APP_GUARD } from '@nestjs/core';
import { JwtTokenGuardGuard } from './auth/guard/jwt-token-guard/jwt-token-guard.guard';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [`.env.${process.env.NODE_ENV}`, '.env'],
      expandVariables: true,
    }),

    ConfigModule.forFeature(jwtConfig),
    JwtModule.registerAsync(jwtConfig.asProvider()),

    // ✅ ADD THIS BLOCK
    I18nModule.forRoot({
      fallbackLanguage: 'en', // default language
      loaderOptions: {
        path: path.join(__dirname, '/i18n/'), // where translation files will be
        watch: true, // auto reload on change
      },
      resolvers: [
        { use: QueryResolver, options: ['lang'] }, // ?lang=ko
        HeaderResolver, // Accept-Language: ko
      ],
    }),

    PaginationModule,
    UserModule,
    PrismaModule,
    AuthModule,
  ],

  controllers: [AppController],
  providers: [AppService, { provide: APP_GUARD, useClass: JwtTokenGuardGuard }],
})
export class AppModule {}
