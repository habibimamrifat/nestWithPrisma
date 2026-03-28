import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LogInDto } from './dto/logIn.dto';
import { Auth } from './decorators/auth/auth.decorator';
import { AuthType } from './enum/authType.enum';

@Controller('auth')
export class AuthController {
  constructor(private readonly authservice: AuthService) {}

  @Post('/logIn')
  @Auth(AuthType.None)
  @HttpCode(HttpStatus.OK)
  public logIn(@Body() loginDto: LogInDto) {
    return this.authservice.logIn(loginDto.email, loginDto.password);
  }
}
