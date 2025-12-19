/* eslint-disable prettier/prettier */
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HealthController } from './health/health.controller';
import { AnimeController } from './anime/anime.controller';
import { AnimeService } from './anime/anime.service';
import { AnimeModule } from './anime/anime.module';
import { ConfigModule } from '@nestjs/config';
import { DrizzleModule } from './drizzle/drizzle.module';
import { UserModule } from './user/user.module';
import { CommentModule } from './comment/comment.module';
import configuration from './config/configuration';
import { LoggerMiddleware } from './lib/logger.middleware';
@Module({
  imports: [
    AnimeModule,
    ConfigModule.forRoot({
      load: [configuration],
      isGlobal: true,
    }),
    DrizzleModule,
    UserModule,
    CommentModule,
  ],
  controllers: [AppController, HealthController, AnimeController],
  providers: [AppService, AnimeService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*path');
  }
}
