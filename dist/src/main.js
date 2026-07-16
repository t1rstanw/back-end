"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const customLogger_1 = __importDefault(require("./common/customLogger"));
const http_exception_filter_1 = require("./lib/http-exception.filter");
const drizzle_query_error_filter_1 = require("./drizzle/drizzle-query-error.filter");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useLogger(new customLogger_1.default());
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new http_exception_filter_1.HttpExceptionFilter());
    app.useGlobalFilters(new drizzle_query_error_filter_1.DrizzleQueryErrorFilter());
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
        forbidUnknownValues: true,
        exceptionFactory: (errors = []) => {
            const formattedErrors = errors.reduce((acc, err) => {
                acc[err.property] = Object.values(err.constraints || {});
                return acc;
            }, {});
            return new common_1.BadRequestException({
                details: { body: formattedErrors },
            });
        },
    }));
    app.enableCors({
        origin: ['http://localhost:5173'],
        maxAge: 3 * 60 * 60,
    });
    await app.listen(process.env.PORT ?? 3000, () => {
        new common_1.Logger().log('🚀 Server listening on http://127.0.0.1:3000');
    });
}
void bootstrap();
//# sourceMappingURL=main.js.map