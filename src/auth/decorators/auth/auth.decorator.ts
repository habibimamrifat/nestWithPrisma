import { SetMetadata } from '@nestjs/common';
import { AuthType } from 'src/auth/enum/authType.enum';
import { AUTH_TYPE_KEY } from 'src/const/authConstent';

export const Auth = (...authTypes: AuthType[]) =>
  SetMetadata(AUTH_TYPE_KEY, AuthType);
