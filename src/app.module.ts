import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './bounded-contexts/products/products.module';
import { DatabaseModule } from './bounded-contexts/shared/infraestructure/database/database.module';
import { LikesModule } from './bounded-contexts/likes/likes.module';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './bounded-contexts/shared/infraestructure/guards/jwt-auth.guard';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './bounded-contexts/shared/infraestructure/auth-strategies/jwt.strategies';
import { AccountModule } from './bounded-contexts/account/account.module';
import { NotificationsModule } from './bounded-contexts/notifications/notifications.module';
import { ReviewsModule } from './bounded-contexts/reviews/reviews.module';
import { OrdersModule } from './bounded-contexts/orders/orders.module';
import { GlobalExceptionFilter } from './bounded-contexts/shared/infraestructure/exceptions/global-exception.filter';
import { OptionalJwtGuard } from './bounded-contexts/shared/infraestructure/guards/optional-jwt-auth.guard';
import { RolesGuard } from './bounded-contexts/shared/infraestructure/guards/roles.guard';
import { AppConfigModule } from './bounded-contexts/shared/infraestructure/config/app-config.module';

@Module({
  imports: [
    PassportModule,
    ProductsModule,
    DatabaseModule,
    LikesModule,
    AccountModule,
    NotificationsModule,
    ReviewsModule,
    OrdersModule,
    AppConfigModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter,
    },
    JwtStrategy,
    OptionalJwtGuard,
  ],
})
export class AppModule {}
