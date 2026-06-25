import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';
import { UserRole } from '../common/enums/user-role.enum';
import { UserBlockedException } from '../common/exceptions/user-blocked.exception';
import { UserNotActiveException } from '../common/exceptions/user-not-active.exception';
import { MailService } from '../mail/mail.service';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    private readonly mailService: MailService,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) {
      throw new BadRequestException('Email is already registered');
    }

    const activationToken = randomBytes(32).toString('hex');
    const telegramLinkCode = randomBytes(4).toString('hex');
    const password = await bcrypt.hash(dto.password, 10);

    const user = await this.usersService.create({
      ...dto,
      password,
      activationToken,
      telegramLinkCode,
      role: UserRole.MEMBER,
      isActive: false,
    });

    const frontendUrl = this.config.get<string>('FRONTEND_URL', 'http://localhost:3000');
    const activationUrl = `${frontendUrl}/pages/activate?token=${activationToken}`;
    await this.mailService.sendActivationEmail(user, activationUrl);

    return {
      message: 'Registration successful. Please activate your account.',
      user: this.usersService.toPublicUser(user),
    };
  }

  async activate(token: string) {
    const user = await this.usersService.findByActivationToken(token);
    if (!user) {
      throw new BadRequestException('Invalid activation token');
    }

    await user.update({ isActive: true, activationToken: null });
    return { message: 'Account activated' };
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user || user.isDeleted) {
      throw new UnauthorizedException('Invalid credentials');
    }
    if (!user.isActive) {
      throw new UserNotActiveException();
    }
    if (user.isBlocked) {
      throw new UserBlockedException();
    }

    const passwordMatches = await bcrypt.compare(dto.password, user.password);
    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      role: user.role,
    });

    return {
      accessToken,
      user: this.usersService.toPublicUser(user),
    };
  }
}
