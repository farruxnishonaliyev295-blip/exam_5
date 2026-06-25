"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const path_1 = require("path");
const app_module_1 = require("./app.module");
const response_transform_interceptor_1 = require("./common/interceptors/response-transform.interceptor");
const global_exception_filter_1 = require("./common/filters/global-exception.filter");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useStaticAssets((0, path_1.join)(process.cwd(), 'public'));
    app.setBaseViewsDir((0, path_1.join)(process.cwd(), 'views'));
    app.setViewEngine('hbs');
    app.setGlobalPrefix('api', {
        exclude: [
            { path: '', method: common_1.RequestMethod.GET },
            { path: '/', method: common_1.RequestMethod.GET },
            { path: 'pages/books', method: common_1.RequestMethod.GET },
            { path: 'pages/books.html', method: common_1.RequestMethod.GET },
            { path: 'pages/my-books', method: common_1.RequestMethod.GET },
            { path: 'pages/my-books.html', method: common_1.RequestMethod.GET },
            { path: 'pages/profile', method: common_1.RequestMethod.GET },
            { path: 'pages/profile.html', method: common_1.RequestMethod.GET },
            { path: 'pages/login', method: common_1.RequestMethod.GET },
            { path: 'pages/login.html', method: common_1.RequestMethod.GET },
            { path: 'pages/register', method: common_1.RequestMethod.GET },
            { path: 'pages/register.html', method: common_1.RequestMethod.GET },
            { path: 'pages/activate', method: common_1.RequestMethod.GET },
            { path: 'pages/activate.html', method: common_1.RequestMethod.GET },
            { path: 'pages/admin/books', method: common_1.RequestMethod.GET },
            { path: 'pages/admin/books.html', method: common_1.RequestMethod.GET },
            { path: 'pages/admin/users', method: common_1.RequestMethod.GET },
            { path: 'pages/admin/users.html', method: common_1.RequestMethod.GET },
            { path: 'pages/admin/borrows', method: common_1.RequestMethod.GET },
            { path: 'pages/admin/borrows.html', method: common_1.RequestMethod.GET },
        ],
    });
    app.enableCors({
        origin: process.env.FRONTEND_URL || 'http://localhost:3000',
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    app.useGlobalInterceptors(new response_transform_interceptor_1.ResponseTransformInterceptor());
    app.useGlobalFilters(new global_exception_filter_1.GlobalExceptionFilter());
    const swaggerConfig = new swagger_1.DocumentBuilder()
        .setTitle('Smart Library API')
        .setDescription('REST API for Smart Library Management System')
        .setVersion('1.0')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, swaggerConfig);
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    await app.listen(process.env.PORT || 3000);
}
bootstrap();
//# sourceMappingURL=main.js.map