import { Module } from '@nestjs/common';
import { ConsoleMailAdapter } from './console-mail.adapter';
import { MailService } from './mail.service';
import { SmtpMailAdapter } from './smtp-mail.adapter';

@Module({
  providers: [ConsoleMailAdapter, SmtpMailAdapter, MailService],
  exports: [MailService],
})
export class MailModule {}
