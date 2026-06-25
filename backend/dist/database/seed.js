"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const bcrypt = require("bcrypt");
const dotenv_1 = require("dotenv");
const sequelize_typescript_1 = require("sequelize-typescript");
const book_model_1 = require("../books/book.model");
const borrow_model_1 = require("../borrows/borrow.model");
const user_model_1 = require("../users/user.model");
const seed_data_1 = require("./seed-data");
(0, dotenv_1.config)();
async function seed() {
    const sequelize = new sequelize_typescript_1.Sequelize({
        dialect: 'postgres',
        host: process.env.DATABASE_HOST || 'localhost',
        port: Number(process.env.DATABASE_PORT || 5432),
        username: process.env.DATABASE_USER || 'library_user',
        password: process.env.DATABASE_PASSWORD || 'library_password',
        database: process.env.DATABASE_NAME || 'smart_library',
        models: [user_model_1.User, book_model_1.Book, borrow_model_1.Borrow],
        logging: false,
    });
    await sequelize.sync();
    for (const seedUser of seed_data_1.seedUsers) {
        const password = await bcrypt.hash(seedUser.password, 10);
        await user_model_1.User.findOrCreate({
            where: { email: seedUser.email },
            defaults: {
                ...seedUser,
                password,
            },
        });
    }
    for (const book of seed_data_1.seedBooks) {
        await book_model_1.Book.findOrCreate({ where: { isbn: book.isbn }, defaults: book });
    }
    await sequelize.close();
}
seed()
    .then(() => {
    console.log('Seed completed');
})
    .catch((error) => {
    console.error(error);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map