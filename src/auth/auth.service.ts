import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { UserService } from 'src/user/user.service';
import { HashingService } from './providers/hashing.service';
import { JwtService } from '@nestjs/jwt';
import { jwtConfig } from 'src/config/jwt.config';
import type { ConfigType } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    @Inject(forwardRef(() => UserService))
    private readonly userService: UserService,
    private readonly hashingService: HashingService,
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    @Inject(jwtConfig.KEY)
    private readonly jwtConfigaration: ConfigType<typeof jwtConfig>,
  ) {}

  public async logIn(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    // ✅ user not found
    if (!user) {
      throw new NotFoundException('User with this email not found');
    }

    // ✅ password safety check
    if (!user.password) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await this.hashingService.matchHash(
      password,
      user.password,
    );

    // ✅ wrong password
    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // ✅ remove sensitive data
    const { password: _password, ...safeUser } = user;

    const accessToken = await this.jwtService.signAsync(
      {
        sub: user.id,
        email: user.email,
      },
      {
        secret: this.jwtConfigaration.secret,
        issuer: this.jwtConfigaration.issuer,
        audience: this.jwtConfigaration.audience,
        expiresIn: this.jwtConfigaration.accessTokenTtl,
      },
    );
    // ✅ FIXED RETURN
    return {
      message: 'Login successful',
      data: safeUser,
      accessToken: accessToken,
    };
  }
}
