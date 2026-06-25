import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { Book } from '../books/book.model';
import { User } from '../users/user.model';
import { MailAdapter } from './mail-adapter.interface';

@Injectable()
export class SmtpMailAdapter implements MailAdapter {
  private readonly transporter;
  private readonly from: string;

  constructor(config: ConfigService) {
    this.from = config.get<string>('SMTP_FROM', 'library@example.com');
    this.transporter = nodemailer.createTransport({
      host: config.get<string>('SMTP_HOST'),
      port: Number(config.get<string>('SMTP_PORT', '587')),
      auth: {
        user: config.get<string>('SMTP_USER'),
        pass: config.get<string>('SMTP_PASS'),
      },
    });
  }

  async sendActivationEmail(user: User, activationUrl: string): Promise<void> {
    await this.transporter.sendMail({
      from: this.from,
      to: user.email,
      subject: 'Welcome to Smart Library',
      text: `Welcome to Smart Library. Please activate your account: ${activationUrl}`,
    });
  }

  async sendBorrowConfirmation(user: User, book: Book): Promise<void> {
    await this.transporter.sendMail({
      from: this.from,
      to: user.email,
      subject: 'Book borrowed',
      text: `You borrowed "${book.title}".`,
    });
  }

  async sendReturnConfirmation(user: User, book: Book): Promise<void> {
    await this.transporter.sendMail({
      from: this.from,
      to: user.email,
      subject: 'Book returned',
      text: `You returned "${book.title}".`,
    });
  }
}
