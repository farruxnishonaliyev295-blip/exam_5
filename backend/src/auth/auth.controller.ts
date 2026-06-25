import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register member account' })
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Get('activate')
  @ApiOperation({ summary: 'Activate account by token' })
  activate(@Query('token') token: string) {
    return this.authService.activate(token);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login and get JWT access token' })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
}
