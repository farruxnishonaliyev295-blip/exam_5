"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebController = void 0;
const common_1 = require("@nestjs/common");
let WebController = class WebController {
    render(res, page) {
        return res.render(page.template, { title: page.title });
    }
    index(res) {
        return this.render(res, {
            title: 'Smart Library',
            template: 'index',
        });
    }
    books(res) {
        return this.render(res, {
            title: 'Books - Smart Library',
            template: 'pages/books',
        });
    }
    myBooks(res) {
        return this.render(res, {
            title: 'My Books - Smart Library',
            template: 'pages/my-books',
        });
    }
    profile(res) {
        return this.render(res, {
            title: 'Profile - Smart Library',
            template: 'pages/profile',
        });
    }
    login(res) {
        return this.render(res, {
            title: 'Login - Smart Library',
            template: 'pages/login',
        });
    }
    register(res) {
        return this.render(res, {
            title: 'Register - Smart Library',
            template: 'pages/register',
        });
    }
    activate(res) {
        return this.render(res, {
            title: 'Activate - Smart Library',
            template: 'pages/activate',
        });
    }
    adminBooks(res) {
        return this.render(res, {
            title: 'Admin Books - Smart Library',
            template: 'pages/admin/books',
        });
    }
    adminUsers(res) {
        return this.render(res, {
            title: 'Admin Users - Smart Library',
            template: 'pages/admin/users',
        });
    }
    adminBorrows(res) {
        return this.render(res, {
            title: 'Admin Borrows - Smart Library',
            template: 'pages/admin/borrows',
        });
    }
};
exports.WebController = WebController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WebController.prototype, "index", null);
__decorate([
    (0, common_1.Get)(['pages/books', 'pages/books.html']),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WebController.prototype, "books", null);
__decorate([
    (0, common_1.Get)(['pages/my-books', 'pages/my-books.html']),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WebController.prototype, "myBooks", null);
__decorate([
    (0, common_1.Get)(['pages/profile', 'pages/profile.html']),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WebController.prototype, "profile", null);
__decorate([
    (0, common_1.Get)(['pages/login', 'pages/login.html']),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WebController.prototype, "login", null);
__decorate([
    (0, common_1.Get)(['pages/register', 'pages/register.html']),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WebController.prototype, "register", null);
__decorate([
    (0, common_1.Get)(['pages/activate', 'pages/activate.html']),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WebController.prototype, "activate", null);
__decorate([
    (0, common_1.Get)(['pages/admin/books', 'pages/admin/books.html']),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WebController.prototype, "adminBooks", null);
__decorate([
    (0, common_1.Get)(['pages/admin/users', 'pages/admin/users.html']),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WebController.prototype, "adminUsers", null);
__decorate([
    (0, common_1.Get)(['pages/admin/borrows', 'pages/admin/borrows.html']),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WebController.prototype, "adminBorrows", null);
exports.WebController = WebController = __decorate([
    (0, common_1.Controller)()
], WebController);
//# sourceMappingURL=web.controller.js.map