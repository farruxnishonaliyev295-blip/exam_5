# Smart Library Management System

Fullstack exam project based on `smart-library-architecture.md`.

The app is now served by one NestJS backend. API routes live under `/api/*`, and the browser UI is rendered with HBS templates from the same server.

## Features

* member registration and email activation
* JWT login
* `ADMIN` and `MEMBER` roles
* book catalog with search, sorting, and pagination
* admin book CRUD and cover upload
* member borrow and return flow
* admin user management
* admin borrow history view
* Redis cache for `GET /api/books`
* Swagger documentation
* Telegram bot integration with console fallback
* Mail integration with console fallback
* HBS frontend served by NestJS

## Project Structure

```text
.
+-- backend
|   +-- src
|   |   +-- auth
|   |   +-- users
|   |   +-- books
|   |   +-- borrows
|   |   +-- mail
|   |   +-- telegram
|   |   +-- cache
|   |   +-- uploads
|   |   +-- database
|   |   +-- common
|   |   +-- web
|   |   +-- app.module.ts
|   |   +-- main.ts
|   +-- views
|   |   +-- index.hbs
|   |   +-- pages
|   +-- public
|   |   +-- css
|   |   +-- js
|   +-- uploads/books
|   +-- package.json
|   +-- package-lock.json
+-- .env.example
+-- smart-library-architecture.md
```

## Windows From ZIP

Use this section if you received the project as a `.zip` file and want to run it on Windows.

The recommended Windows setup is **WSL 2 + Ubuntu**. This keeps PostgreSQL, Redis, Node.js, and npm commands the same as on Linux.

### 1. Install WSL 2 and Ubuntu

Open PowerShell as Administrator:

```powershell
wsl --install -d Ubuntu
```

Restart Windows if the installer asks for it. Then open **Ubuntu** from the Start menu and create your Linux username/password.

### 2. Unzip the Project

Recommended: unzip the project into the Ubuntu filesystem, not into `C:\`.

In Ubuntu terminal:

```bash
cd ~
mkdir -p projects
cd projects
```

If the zip is in Windows Downloads, copy and unzip it from WSL:

```bash
cp /mnt/c/Users/YOUR_WINDOWS_USERNAME/Downloads/5-month-exams.zip .
unzip 5-month-exams.zip
cd 5-month-exams
```

If the unzipped folder has another name, `cd` into that folder instead.

### 3. Install Node.js 20, PostgreSQL, and Redis

```bash
sudo apt update
sudo apt install -y curl unzip postgresql postgresql-contrib redis-server
curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
source ~/.bashrc
nvm install 20
nvm use 20
node -v
npm -v
```

Start PostgreSQL and Redis:

```bash
sudo service postgresql start
sudo service redis-server start
```

Check Redis:

```bash
redis-cli ping
```

Expected output:

```text
PONG
```

### 4. Create PostgreSQL User and Database

From the project root in Ubuntu:

```bash
sudo -u postgres psql -c "CREATE USER library_user WITH PASSWORD 'library_password';"
sudo -u postgres psql -c "ALTER USER library_user WITH PASSWORD 'library_password';"
sudo -u postgres psql -c "CREATE DATABASE smart_library OWNER library_user;"
```

If `CREATE USER` or `CREATE DATABASE` says it already exists, continue.

### 5. Create Backend Environment File

From the project root:

```bash
cp .env.example backend/.env
```

The default values are ready for WSL:

```text
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=library_user
DATABASE_PASSWORD=library_password
DATABASE_NAME=smart_library

REDIS_HOST=localhost
REDIS_PORT=6379

APP_URL=http://localhost:3000
FRONTEND_URL=http://localhost:3000
```

### 6. Install Packages, Seed Database, and Run

```bash
cd backend
npm install
npm run seed
npm run start:dev
```

Wait until Nest prints that the application started. Then open in Windows browser:

```text
http://localhost:3000
```

Swagger:

```text
http://localhost:3000/api/docs
```

Seeded accounts:

```text
admin@library.local / admin123
member@library.local / member123
```

If port `3000` is busy, run:

```bash
PORT=3001 npm run start:dev
```

Then open:

```text
http://localhost:3001
```

## Requirements

Install these before running the project:

* Node.js 20+
* npm
* PostgreSQL
* Redis

## Install Dependencies

### macOS

```bash
brew install postgresql@18 redis
brew services start postgresql@18
brew services start redis
```

### Ubuntu/Debian

```bash
sudo apt update
sudo apt install -y nodejs npm postgresql postgresql-contrib redis-server
sudo systemctl enable --now postgresql
sudo systemctl enable --now redis-server
```

If the distro package gives you an old Node.js version, install Node.js 20+ from NodeSource or use `nvm`.

### Windows

Recommended setup for this project on Windows is WSL 2 with Ubuntu:

```bash
sudo apt update
sudo apt install -y nodejs npm postgresql postgresql-contrib redis-server
sudo service postgresql start
sudo service redis-server start
```

Native Windows also works, but you must install and run these services yourself:

* Node.js 20+ from the official Node.js installer
* PostgreSQL from the official PostgreSQL installer
* Redis through WSL, or a Redis-compatible Windows service such as Memurai

If PostgreSQL or Redis are already installed on any OS, just make sure they are running locally before starting the app.

## Database Setup

Create the local PostgreSQL user and database:

macOS or Linux:

```bash
psql -d postgres -c "CREATE USER library_user WITH PASSWORD 'library_password';"
psql -d postgres -c "ALTER USER library_user WITH PASSWORD 'library_password';"
psql -d postgres -c "CREATE DATABASE smart_library OWNER library_user;"
```

Ubuntu/Debian may require the `postgres` system user:

```bash
sudo -u postgres psql -c "CREATE USER library_user WITH PASSWORD 'library_password';"
sudo -u postgres psql -c "ALTER USER library_user WITH PASSWORD 'library_password';"
sudo -u postgres psql -c "CREATE DATABASE smart_library OWNER library_user;"
```

Windows native PostgreSQL:

1. Open SQL Shell (`psql`) or pgAdmin.
2. Connect as the PostgreSQL admin user created during installation.
3. Run the same SQL commands:

```sql
CREATE USER library_user WITH PASSWORD 'library_password';
ALTER USER library_user WITH PASSWORD 'library_password';
CREATE DATABASE smart_library OWNER library_user;
```

If `CREATE USER` says the role already exists, run the `ALTER USER` command and continue.
If `CREATE DATABASE` says the database already exists, that is fine.

## Environment Setup

Create `backend/.env` from the root example:

macOS/Linux/WSL:

```bash
cp .env.example backend/.env
```

Windows PowerShell:

```powershell
Copy-Item .env.example backend/.env
```

Default local values:

```text
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=library_user
DATABASE_PASSWORD=library_password
DATABASE_NAME=smart_library

REDIS_HOST=localhost
REDIS_PORT=6379

JWT_SECRET=change-me
JWT_EXPIRES_IN=1d

APP_URL=http://localhost:3000
FRONTEND_URL=http://localhost:3000
```

SMTP and Telegram are optional. If they are empty, the backend uses console adapters and still works.

Optional SMTP variables:

```text
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
SMTP_FROM=
```

Optional Telegram variable:

```text
TELEGRAM_BOT_TOKEN=
```

## Run Without Docker

From the project root:

macOS/Linux/WSL:

```bash
cd backend
npm install
npm run start:dev
```

Windows PowerShell:

```powershell
cd backend
npm install
npm run start:dev
```

Open:

```text
Frontend: http://localhost:3000
Backend API: http://localhost:3000/api
Swagger: http://localhost:3000/api/docs
```

The backend automatically creates tables and seeds the admin account and starter books when it starts.

## Seeded Accounts

```text
email: admin@library.local
password: admin123
role: ADMIN

email: member@library.local
password: member123
role: MEMBER
```

Use this account to open the admin panel.

Admin pages:

```text
http://localhost:3000/pages/admin/books
http://localhost:3000/pages/admin/users
http://localhost:3000/pages/admin/borrows
```

Member pages:

```text
http://localhost:3000/pages/books
http://localhost:3000/pages/my-books
http://localhost:3000/pages/profile
```

Old `.html` routes are still supported for compatibility, for example `/pages/books.html`.

## Main User Flows

### Member Flow

1. Open `http://localhost:3000/pages/register`.
2. Register a member account.
3. Check the backend terminal for the activation link because mail uses console fallback by default.
4. Open the activation link.
5. Login from `http://localhost:3000/pages/login`.
6. Browse books.
7. Borrow a book.
8. Open `My books`.
9. Return the book.

### Admin Flow

1. Login with `admin@library.local / admin123`.
2. Open `Admin books`.
3. Create, edit, delete books.
4. Upload book covers.
5. Open `Admin users`.
6. Block or soft-delete users.
7. Open `Borrow records`.
8. View all borrow history.

Admin can view borrow records, but cannot manually create, update, or delete them. Borrow records change only through member borrow/return logic.

## Useful Commands

Install dependencies:

```bash
cd backend
npm install
```

Run in watch mode:

```bash
npm run start:dev
```

Seed database manually:

```bash
npm run seed
```

Build:

```bash
npm run build
```

Run the built app:

```bash
npm run build
npm start
```

Run tests:

```bash
npm test
```

## Frontend Files

The frontend is inside the backend:

```text
backend/views
backend/public/css/styles.css
backend/public/js
```

NestJS renders HBS pages from `backend/views`, while static assets are served from `backend/public`.

## Uploads

Book covers are stored in:

```text
backend/uploads/books
```

Uploaded files are served through the backend under `/uploads`.

## Troubleshooting

PostgreSQL connection error:

macOS:

```bash
brew services start postgresql@18
psql -d postgres -c "\l"
```

Ubuntu/Debian:

```bash
sudo systemctl start postgresql
sudo -u postgres psql -c "\l"
```

Windows WSL:

```bash
sudo service postgresql start
sudo -u postgres psql -c "\l"
```

Redis connection warnings:

macOS:

```bash
brew services start redis
redis-cli ping
```

Ubuntu/Debian:

```bash
sudo systemctl start redis-server
redis-cli ping
```

Windows WSL:

```bash
sudo service redis-server start
redis-cli ping
```

Port `3000` already in use:

macOS/Linux/WSL:

```bash
lsof -i :3000
```

Then stop the process using that port, or run the backend with another port:

macOS/Linux/WSL:

```bash
PORT=3001 npm run start:dev
```

Windows PowerShell:

```powershell
$env:PORT=3001
npm run start:dev
```
