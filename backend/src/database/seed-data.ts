import { UserRole } from '../common/enums/user-role.enum';

export const seedUsers = [
  {
    fullName: 'Library Admin',
    email: 'admin@library.local',
    password: 'admin123',
    role: UserRole.ADMIN,
    isActive: true,
    isBlocked: false,
    isDeleted: false,
    telegramLinkCode: 'admin000',
  },
  {
    fullName: 'Library Member',
    email: 'member@library.local',
    password: 'member123',
    role: UserRole.MEMBER,
    isActive: true,
    isBlocked: false,
    isDeleted: false,
    telegramLinkCode: 'member00',
  },
];

export const seedBooks = [
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    isbn: '9780132350884',
    publishedYear: 2008,
    availableCopies: 4,
  },
  {
    title: 'Domain-Driven Design',
    author: 'Eric Evans',
    isbn: '9780321125217',
    publishedYear: 2003,
    availableCopies: 2,
  },
  {
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    isbn: '9781449373320',
    publishedYear: 2017,
    availableCopies: 3,
  },
  {
    title: 'Refactoring',
    author: 'Martin Fowler',
    isbn: '9780134757599',
    publishedYear: 2018,
    availableCopies: 5,
  },
  {
    title: 'The Pragmatic Programmer',
    author: 'David Thomas, Andrew Hunt',
    isbn: '9780135957059',
    publishedYear: 2019,
    availableCopies: 4,
  },
];
