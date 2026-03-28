import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { jwtConfig } from 'src/config/jwt.config';
import { REQUEST_USER_KEY } from 'src/const/authConstent';

interface JwtPayload {
  sub: string; // user id
  email: string;
  // add more fields if you include them in token
}

@Injectable()
export class JwtTokenGuardGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    @Inject(jwtConfig.KEY)
    private readonly jwtConfigEnv: ConfigType<typeof jwtConfig>,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    //extract the request from the exacution context
    const request = context.switchToHttp().getRequest<Request>();
    const token = this.getTheTokenFromTheRequest(request);
    if (!token) {
      throw new UnauthorizedException(
        'the token is missing you are not authorized',
      );
    }

    try {
      const payload = await this.jwtService.verifyAsync<JwtPayload>(token, {
        secret: this.jwtConfigEnv.secret,
        audience: this.jwtConfigEnv.audience,
        issuer: this.jwtConfigEnv.issuer,
      });

      console.log('payload', payload);

      request[REQUEST_USER_KEY] = payload;
    } catch (error) {
      throw new UnauthorizedException(
        'you are not authorized to access this request',
      );
    }

    //valuidate the token
    return true;
  }

  private getTheTokenFromTheRequest(request: Request): string | undefined {
    const authHeader = request.headers.authorization;
    console.log('auth hedder', authHeader);
    if (!authHeader) return undefined;

    const [type, token] = authHeader.split(' ');

    if (type !== 'Bearer') return undefined;

    return token;
  }
}
