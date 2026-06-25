import { Injectable } from '@nestjs/common';
import { extname } from 'path';

@Injectable()
export class UploadsService {
  saveBookCover(file: Express.Multer.File): string {
    return `/uploads/books/${file.filename}`;
  }

  getBookCoverFilename(originalName: string): string {
    const safeBase = originalName
      .replace(extname(originalName), '')
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .slice(0, 40);
    return `${Date.now()}-${safeBase}${extname(originalName).toLowerCase()}`;
  }
}
