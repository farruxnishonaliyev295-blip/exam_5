import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { User } from './user.model';
import { UpdateProfileDto } from './dto/update-profile.dto';

export type PublicUser = Omit<User['dataValues'], 'password' | 'activationToken'>;

@Injectable()
export class UsersService {
  constructor(@InjectModel(User) private readonly userModel: typeof User) {}

  async create(data: Partial<User>): Promise<User> {
    return this.userModel.create(data as any);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userModel.findOne({ where: { email } });
  }

  async findByActivationToken(token: string): Promise<User | null> {
    return this.userModel.findOne({ where: { activationToken: token } });
  }

  async findByTelegramLinkCode(code: string): Promise<User | null> {
    return this.userModel.findOne({ where: { telegramLinkCode: code } });
  }

  async findByTelegramChatId(chatId: string): Promise<User | null> {
    return this.userModel.findOne({ where: { telegramChatId: chatId } });
  }

  async findById(id: number): Promise<User> {
    const user = await this.userModel.findByPk(id);
    if (!user || user.isDeleted) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async getProfile(userId: number) {
    return this.toPublicUser(await this.findById(userId));
  }

  async updateProfile(userId: number, dto: UpdateProfileDto) {
    const user = await this.findById(userId);
    await user.update(dto);
    return this.toPublicUser(user);
  }

  async findAllForAdmin(query: { search?: string }) {
    const where = query.search
      ? {
          [Op.or]: [
            { fullName: { [Op.iLike]: `%${query.search}%` } },
            { email: { [Op.iLike]: `%${query.search}%` } },
          ],
        }
      : {};

    const users = await this.userModel.findAll({
      where,
      order: [['createdAt', 'DESC']],
    });
    return users.map((user) => this.toPublicUser(user));
  }

  async blockUser(userId: number) {
    const user = await this.findById(userId);
    await user.update({ isBlocked: true });
    return this.toPublicUser(user);
  }

  async deleteUser(userId: number) {
    const user = await this.findById(userId);
    await user.update({ isDeleted: true, isActive: false });
    return this.toPublicUser(user);
  }

  async linkTelegram(userId: number, chatId: string) {
    const user = await this.findById(userId);
    await user.update({ telegramChatId: chatId });
    return this.toPublicUser(user);
  }

  toPublicUser(user: User) {
    const plain = user.get({ plain: true }) as unknown as Record<string, unknown>;
    delete plain.password;
    delete plain.activationToken;
    return plain;
  }
}
