import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { JwtTokenGuardGuard } from '../jwt-token-guard/jwt-token-guard.guard';
import { AuthType } from 'src/auth/enum/authType.enum';
import { AUTH_TYPE_KEY } from 'src/const/authConstent';

@Injectable()
export class AuthenticationGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly accessTokenGuard: JwtTokenGuardGuard,
  ) {}

  // default = protected route
  private static readonly defaultAuthType = AuthType.Bearer;

  // ✅ getter → avoids "used before initialization" error
  private get authTypeMapGuard() {
    return {
      [AuthType.Bearer]: this.accessTokenGuard, // JWT guard
      [AuthType.None]: { canActivate: () => true }, // allow
    };
  }

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    // 🔥 read metadata set by decorator
    const authType =
      this.reflector.get<AuthType>(AUTH_TYPE_KEY, context.getHandler()) ??
      AuthenticationGuard.defaultAuthType;

    const guard = this.authTypeMapGuard[authType];

    // delegate to correct guard
    return guard.canActivate(context);
  }
}
