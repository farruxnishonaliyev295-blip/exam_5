import { Controller, Get, Res } from '@nestjs/common';
import { Response } from 'express';

type PageConfig = {
  title: string;
  template: string;
};

@Controller()
export class WebController {
  private render(res: Response, page: PageConfig) {
    return res.render(page.template, { title: page.title });
  }

  @Get()
  index(@Res() res: Response) {
    return this.render(res, {
      title: 'Smart Library',
      template: 'index',
    });
  }

  @Get(['pages/books', 'pages/books.html'])
  books(@Res() res: Response) {
    return this.render(res, {
      title: 'Books - Smart Library',
      template: 'pages/books',
    });
  }

  @Get(['pages/my-books', 'pages/my-books.html'])
  myBooks(@Res() res: Response) {
    return this.render(res, {
      title: 'My Books - Smart Library',
      template: 'pages/my-books',
    });
  }

  @Get(['pages/profile', 'pages/profile.html'])
  profile(@Res() res: Response) {
    return this.render(res, {
      title: 'Profile - Smart Library',
      template: 'pages/profile',
    });
  }

  @Get(['pages/login', 'pages/login.html'])
  login(@Res() res: Response) {
    return this.render(res, {
      title: 'Login - Smart Library',
      template: 'pages/login',
    });
  }

  @Get(['pages/register', 'pages/register.html'])
  register(@Res() res: Response) {
    return this.render(res, {
      title: 'Register - Smart Library',
      template: 'pages/register',
    });
  }

  @Get(['pages/activate', 'pages/activate.html'])
  activate(@Res() res: Response) {
    return this.render(res, {
      title: 'Activate - Smart Library',
      template: 'pages/activate',
    });
  }

  @Get(['pages/admin/books', 'pages/admin/books.html'])
  adminBooks(@Res() res: Response) {
    return this.render(res, {
      title: 'Admin Books - Smart Library',
      template: 'pages/admin/books',
    });
  }

  @Get(['pages/admin/users', 'pages/admin/users.html'])
  adminUsers(@Res() res: Response) {
    return this.render(res, {
      title: 'Admin Users - Smart Library',
      template: 'pages/admin/users',
    });
  }

  @Get(['pages/admin/borrows', 'pages/admin/borrows.html'])
  adminBorrows(@Res() res: Response) {
    return this.render(res, {
      title: 'Admin Borrows - Smart Library',
      template: 'pages/admin/borrows',
    });
  }
}
